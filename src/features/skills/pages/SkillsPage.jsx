
import { useState } from "react";
import { Plus, Trash2, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import "./SkillsPage.css";

import {
  useSkills,
  useCreateSkill,
  useDeleteSkill,
} from "../hooks/useSkills";

const getSkillsArray = (response) => {
  return (
    response?.data?.skills ??
    response?.data?.rows ??
    response?.skills ??
    response?.data ??
    []
  );
};

const SkillsPage = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useSkills();

  const createSkill = useCreateSkill();
  const deleteSkill = useDeleteSkill();

  const skills = getSkillsArray(data);

  const handleCreate = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      toast.error("Please enter a skill name");
      return;
    }

    try {
      await createSkill.mutateAsync({
        name: name.trim(),
        description: description.trim(),
      });

      toast.success("Skill created successfully");

      setName("");
      setDescription("");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
        "Failed to create skill"
      );
    }
  };

  const handleDelete = async (skill) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${skill.name}"?`
    );

    if (!confirmed) return;

    try {
      await deleteSkill.mutateAsync(skill.id);

      toast.success("Skill deleted successfully");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
        "Failed to delete skill"
      );
    }
  };

  return (
    <div className="skills-page">
      <div className="skills-header">
        <div>
          <h1>Skills Management</h1>
          <p>Manage the skills available in TCD.</p>
        </div>

        <button
          type="button"
          className="skills-refresh-btn"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Create Skill */}
      <section className="skills-card">
        <h2>
          <Plus size={19} />
          Add New Skill
        </h2>

        <form onSubmit={handleCreate}>
          <div className="skills-form-group">
            <label htmlFor="skillName">Skill Name *</label>

            <input
              id="skillName"
              type="text"
              placeholder="Example: Node.js"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={100}
              required
            />
          </div>

          <div className="skills-form-group">
            <label htmlFor="skillDescription">
              Description
            </label>

            <textarea
              id="skillDescription"
              placeholder="Enter skill description"
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              rows={3}
            />
          </div>

          <button
            type="submit"
            className="skills-primary-btn"
            disabled={createSkill.isPending}
          >
            <Plus size={17} />
            {createSkill.isPending ? "Creating..." : "Create Skill"}
          </button>
        </form>
      </section>

      {/* Skills List */}
      <section className="skills-card">
        <div className="skills-list-header">
          <div>
            <h2>All Skills</h2>
            <p>{skills.length} skills available</p>
          </div>
        </div>

        {isLoading && (
          <p className="skills-message">
            Loading skills...
          </p>
        )}

        {isError && (
          <div className="skills-error">
            <p>
              {error?.response?.data?.message ||
                "Unable to load skills"}
            </p>

            <button onClick={() => refetch()}>
              Try Again
            </button>
          </div>
        )}

        {!isLoading && !isError && skills.length === 0 && (
          <div className="skills-empty">
            No skills found. Create your first skill.
          </div>
        )}

        {!isLoading && !isError && skills.length > 0 && (
          <div className="skills-table-wrapper">
            <table className="skills-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Skill Name</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {skills.map((skill, index) => (
                  <tr key={skill.id}>
                    <td>{index + 1}</td>

                    <td className="skill-name">
                      {skill.name}
                    </td>

                    <td>
                      {skill.description || "—"}
                    </td>

                    <td>
                      <button
                        type="button"
                        className="skills-delete-btn"
                        onClick={() => handleDelete(skill)}
                        disabled={deleteSkill.isPending}
                        title="Delete skill"
                      >
                        <Trash2 size={17} />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default SkillsPage;
