import { useState } from "react";
import { Bars } from "react-loader-spinner";
import "./GithubProfile.css";

export default function GithubProfile() {
  const [loading, setLoading] = useState(false);
  const [username, setUserName] = useState("");
  const [info, setInfo] = useState({});

  async function GetInfo() {
    if (!username.trim()) {
      alert("Please enter a username");
      return;
    }

    const url = `https://api.github.com/users/${username}`;

    try {
      setLoading(true);

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      setInfo(data);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="github-container">
      <h1 className="title">GitHub Profile Finder</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter GitHub username..."
          value={username}
          onChange={(e) => setUserName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") GetInfo();
          }}
        />

        <button onClick={GetInfo} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {loading ? (
        <div className="loader">
          <Bars
            height="80"
            width="80"
            color="#8b5cf6"
            ariaLabel="bars-loading"
            visible={true}
          />
        </div>
      ) : (
        info.login && (
          <div className="profile-card">
            <div className="profile-header">
              <img
                src={info.avatar_url}
                alt={`${info.login}'s avatar`}
                className="avatar"
              />

              <div className="profile-info">
                <h2>{info.name || info.login}</h2>
                <p className="username">@{info.login}</p>

                <p className="bio">
                  {info.bio || "No bio available"}
                </p>
              </div>
            </div>

            <div className="profile-details">
              <div className="detail-card">
                <span>📍</span>
                <p>{info.location || "Not Available"}</p>
              </div>

              <div className="detail-card">
                <span>🏢</span>
                <p>{info.company || "Not Available"}</p>
              </div>

              <div className="detail-card">
                <span>📅</span>
                <p>
                  {new Date(info.created_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>

            <div className="stats">
              <div className="stat-box">
                <h3>{info.followers}</h3>
                <p>Followers</p>
              </div>

              <div className="stat-box">
                <h3>{info.following}</h3>
                <p>Following</p>
              </div>

              <div className="stat-box">
                <h3>{info.public_repos}</h3>
                <p>Repositories</p>
              </div>

              <div className="stat-box">
                <h3>{info.public_gists}</h3>
                <p>Gists</p>
              </div>
            </div>

            <a
              href={info.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-btn"
            >
              View GitHub Profile
            </a>
          </div>
        )
      )}
    </div>
  );
}