import { useRef, useState } from 'react';
import './found-items.css';

const CATEGORIES = [
  'ID card',
  'Phone',
  'Book',
  'Keys',
  'Bag',
  'Clothing',
  'Wallet',
  'Other',
];

const SAMPLE_REPORTER_ID = 'sample-user-001';

const EMPTY_FORM = {
  title: '',
  category: '',
  description: '',
  location: '',
  dateFound: '',
  privateIdentifyingDetail: '',
};

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function validateForm(values) {
  const errors = {};

  if (!values.title.trim()) {
    errors.title = 'Enter the item title.';
  }

  if (!values.category) {
    errors.category = 'Select a category.';
  } else if (!CATEGORIES.includes(values.category)) {
    errors.category = 'Select a category from the list.';
  }

  if (!values.description.trim()) {
    errors.description = 'Enter a description of the item.';
  }

  if (!values.location.trim()) {
    errors.location = 'Enter where the item was found.';
  }

  if (!values.dateFound) {
    errors.dateFound = 'Enter the date the item was found.';
  } else if (!isValidDate(values.dateFound)) {
    errors.dateFound = 'Enter a valid date.';
  } else if (values.dateFound > getTodayDate()) {
    errors.dateFound = 'The date found cannot be in the future.';
  }

  return errors;
}

export default function FoundItems() {
  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submittedReport, setSubmittedReport] = useState(null);
  const nextReportNumberRef = useRef(1);
  const privateDetailsByReportRef = useRef({});
  const today = getTodayDate();

  function handleChange(event) {
    const { name, value } = event.target;

    setFormValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) {
        return current;
      }

      const nextErrors = { ...current };
      delete nextErrors[name];
      return nextErrors;
    });
    setSubmittedReport(null);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm(formValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedReport(null);
      return;
    }

    const reportId = `FR-${String(nextReportNumberRef.current).padStart(4, '0')}`;
    nextReportNumberRef.current += 1;

    const report = {
      id: reportId,
      type: 'found',
      title: formValues.title.trim(),
      category: formValues.category,
      description: formValues.description.trim(),
      location: formValues.location.trim(),
      dateFound: formValues.dateFound,
      createdAt: new Date().toISOString(),
      status: 'open',
      userId: SAMPLE_REPORTER_ID,
    };

    const privateDetail = formValues.privateIdentifyingDetail.trim();
    if (privateDetail) {
      privateDetailsByReportRef.current[reportId] = privateDetail;
    }

    setSubmittedReport(report);
    setFormValues(EMPTY_FORM);
    setErrors({});
  }

  return (
    <section className="found-items">
      <h1>Found Items</h1>
      <p>Report an item you found on campus so its owner can find it.</p>

      {submittedReport && (
        <div
          className="found-items__confirmation"
          role="status"
          aria-live="polite"
        >
          <h2>Found item posted successfully</h2>
          <p>
            Report <strong>{submittedReport.id}</strong> for{' '}
            <strong>{submittedReport.title}</strong> was posted with status{' '}
            <strong>{submittedReport.status}</strong>.
          </p>
        </div>
      )}

      <h2>Post a found item</h2>
      <p className="found-items__note">Fields marked * are required.</p>

      <form className="found-items__form" onSubmit={handleSubmit} noValidate>
        <div className="found-items__field">
          <label htmlFor="found-title">
            Item title <span aria-hidden="true">*</span>
          </label>
          <input
            id="found-title"
            name="title"
            type="text"
            value={formValues.title}
            onChange={handleChange}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'found-title-error' : undefined}
            required
          />
          {errors.title && (
            <p className="found-items__error" id="found-title-error" role="alert">
              {errors.title}
            </p>
          )}
        </div>

        <div className="found-items__field">
          <label htmlFor="found-category">
            Category <span aria-hidden="true">*</span>
          </label>
          <select
            id="found-category"
            name="category"
            value={formValues.category}
            onChange={handleChange}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? 'found-category-error' : undefined}
            required
          >
            <option value="">Select a category</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="found-items__error" id="found-category-error" role="alert">
              {errors.category}
            </p>
          )}
        </div>

        <div className="found-items__field">
          <label htmlFor="found-description">
            Description <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="found-description"
            name="description"
            rows="3"
            value={formValues.description}
            onChange={handleChange}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? 'found-description-error' : undefined}
            required
          />
          {errors.description && (
            <p className="found-items__error" id="found-description-error" role="alert">
              {errors.description}
            </p>
          )}
        </div>

        <div className="found-items__field">
          <label htmlFor="found-location">
            Location where the item was found <span aria-hidden="true">*</span>
          </label>
          <input
            id="found-location"
            name="location"
            type="text"
            value={formValues.location}
            onChange={handleChange}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? 'found-location-error' : undefined}
            required
          />
          {errors.location && (
            <p className="found-items__error" id="found-location-error" role="alert">
              {errors.location}
            </p>
          )}
        </div>

        <div className="found-items__field">
          <label htmlFor="found-date">
            Date Found <span aria-hidden="true">*</span>
          </label>
          <input
            id="found-date"
            name="dateFound"
            type="date"
            max={today}
            value={formValues.dateFound}
            onChange={handleChange}
            aria-invalid={Boolean(errors.dateFound)}
            aria-describedby={errors.dateFound ? 'found-date-error' : undefined}
            required
          />
          {errors.dateFound && (
            <p className="found-items__error" id="found-date-error" role="alert">
              {errors.dateFound}
            </p>
          )}
        </div>

        <div className="found-items__field">
          <label htmlFor="found-private-detail">
            Private identifying detail (optional)
          </label>
          <textarea
            id="found-private-detail"
            name="privateIdentifyingDetail"
            rows="2"
            value={formValues.privateIdentifyingDetail}
            onChange={handleChange}
            aria-describedby="found-private-detail-hint"
          />
          <p className="found-items__hint" id="found-private-detail-hint">
            Kept separate from the public report and never shown in public listings
            or search results.
          </p>
        </div>

        <button type="submit">Post found item</button>
      </form>
    </section>
  );
}
