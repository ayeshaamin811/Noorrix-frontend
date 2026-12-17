import Link from "next/link";
import { FaStar, FaRegStar, FaExternalLinkAlt } from "react-icons/fa";
import Navbar from "../../components/Navbar/Navbar";
import NoorrixFooter from "../../components/Footer/Footer";
import { reviews, REVIEW_SOURCES } from "./reviewsData";
import "./Reviews.css";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// "2026-11-30" -> "30 November 2026", and "2026-11" -> "November 2026".
// Split by hand so no timezone can move the day.
function formatDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  const monthYear = `${MONTHS[month - 1]} ${year}`;
  return day ? `${day} ${monthYear}` : monthYear;
}

// Avatar colours rotate down the list, so neighbouring cards never match.
const AVATAR_COLOURS = ["#ac1c7a", "#2e7d32", "#7b3fa0", "#1f7a8c", "#5d4037", "#3949ab"];

function Stars({ rating }) {
  return (
    <span className="rv-stars" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) =>
        i < rating ? <FaStar key={i} /> : <FaRegStar key={i} />
      )}
    </span>
  );
}

// Five stars filled to the average, e.g. 4.8 fills 96% of the row.
function AverageStars({ value }) {
  const filled = `${Math.max(0, Math.min(100, (value / 5) * 100))}%`;
  const row = Array.from({ length: 5 }, (_, i) => <FaStar key={i} />);
  return (
    <span className="rv-avg-stars" role="img" aria-label={`Average rating ${value.toFixed(1)} out of 5`}>
      <span className="rv-avg-stars-row rv-avg-stars-empty">{row}</span>
      <span className="rv-avg-stars-row rv-avg-stars-fill" style={{ width: filled }}>{row}</span>
    </span>
  );
}

function ReviewCard({ review, index }) {
  const source = REVIEW_SOURCES[review.source];
  return (
    <article className="rv-card">
      <p className="rv-card-text">{review.text}</p>

      <footer className="rv-card-footer">
        <span
          className="rv-avatar"
          style={{ backgroundColor: AVATAR_COLOURS[index % AVATAR_COLOURS.length] }}
          aria-hidden="true"
        >
          {review.name.trim().charAt(0).toUpperCase()}
        </span>
        <div className="rv-author">
          <span className="rv-name">{review.name}</span>
          <Stars rating={review.rating} />
          <time className="rv-date" dateTime={review.date}>
            {formatDate(review.date)}
          </time>
        </div>
        {source && (
          <img
            src={source.logo}
            alt={`Reviewed on ${source.label}`}
            className={`rv-source-logo${source.logoIsIcon ? " rv-source-logo--icon" : ""}`}
            loading="lazy"
          />
        )}
      </footer>
    </article>
  );
}

export default function Reviews() {
  const count = reviews.length;
  // Rounded down to one decimal, so 4.95 shows as 4.9: a 5.0 next to a
  // 4-star review would claim more than the reviews say.
  const rawAverage = count ? reviews.reduce((sum, r) => sum + r.rating, 0) / count : 0;
  const average = Math.floor(rawAverage * 10 + 1e-9) / 10;
  const sourcesUsed = [...new Set(reviews.map((r) => r.source))]
    .map((key) => REVIEW_SOURCES[key])
    .filter(Boolean);
  const profileLinks = sourcesUsed.filter((s) => s.url);

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-3 text-sm">
          <Link href="/" className="breadcrumb text-gray-500 transition-colors">
            Home
          </Link>
          <span className="mx-2 text-gray-300">›</span>
          <span className="text-gray-900 font-medium">Reviews</span>
        </div>
      </div>

      {/* Hero */}
      <section className="rv-hero">
        <div className="rv-hero-accent" />
        <div className="rv-hero-glow" />
        <div className="rv-hero-inner">
          <span className="rv-hero-tag">Customer Reviews</span>
          <h1 className="rv-hero-title">
            What Our <span>Customers</span> Say
          </h1>
          <p className="rv-hero-subtitle">
            Real reviews from people who bought their car from Noorrix Motors.
          </p>

          {count > 0 && (
            <div className="rv-summary">
              <span className="rv-summary-score">{average.toFixed(1)}</span>
              <div className="rv-summary-detail">
                <AverageStars value={average} />
                <span className="rv-summary-count">
                  from {count} review{count === 1 ? "" : "s"}
                </span>
              </div>
              <div className="rv-summary-logos">
                {sourcesUsed.map((s) => (
                  <span className="rv-summary-logo" key={s.label}>
                    <img
                      src={s.logo}
                      alt={s.label}
                      className={s.logoIsIcon ? "rv-summary-icon" : undefined}
                    />
                  </span>
                ))}
              </div>
            </div>
          )}

          {profileLinks.length > 0 && (
            <div className="rv-hero-actions">
              {profileLinks.map((s, i) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rv-hero-btn${i > 0 ? " rv-hero-btn--ghost" : ""}`}
                >
                  See all reviews on {s.label}
                  <FaExternalLinkAlt size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Review wall */}
      <section className="rv-wall">
        <div className="rv-grid">
          {reviews.map((review, index) => (
            <ReviewCard key={review.id} review={review} index={index} />
          ))}
        </div>
      </section>

      <NoorrixFooter />
    </>
  );
}
