import { useState, useRef } from 'react';
import './lost-items.css';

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

const SAMPLE_USER_ID = 'sample-user-001';

const EMPTY_FORM = {
  title: '',
  category: '',
  description: '',
  location: '',
  date: '',
};

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function getNinetyDaysAgo() {
  const date = new Date();
  date.setDate(date.getDate() - 90);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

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
    errors.title = 'Title is required.';
  } else if (values.title.trim().length > 100) {
    errors.title = 'Title must be 100 characters or less.';
  }

  if (!values.category) {
    errors.category = 'Please select a category.';
  } else if (!CATEGORIES.includes(values.category)) {
    errors.category = 'Please select a valid category from the list.';
  }

  if (!values.description.trim()) {
    errors.description = 'Description is required.';
  } else if (values.description.trim().length < 10) {
    errors.description = 'Description must be at least 10 characters.';
  } else if (values.description.trim().length > 500) {
    errors.description = 'Description must be 500 characters or less.';
  }

  if (!values.location.trim()) {
    errors.location = 'Location is required.';
  }

  if (!values.date) {
    errors.date = 'Date is required.';
  } else if (!isValidDate(values.date)) {
    errors.date = 'Please enter a valid date.';
  } else if (values.date > getTodayDate()) {
    errors.date = 'Date cannot be in the future.';
  } else if (values.date < getNinetyDaysAgo()) {
    errors.date = 'Date cannot be more than 90 days in the past.';
  }

  return errors;
}

export default function LostItems() {
  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submittedReport, setSubmittedReport] = useState(null);
  const today = getTodayDate();
  const ninetyDaysAgo = getNinetyDaysAgo();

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

  function handleBlur(event) {
    const { name, value } = event.target;
    const fieldErrors = {};

    // Validate the field that just lost focus
    if (name === 'title') {
      if (!value.trim()) {
        fieldErrors.title = 'Title is required.';
      } else if (value.trim().length > 100) {
        fieldErrors.title = 'Title must be 100 characters or less.';
      }
    } else if (name === 'category') {
      if (!value) {
        fieldErrors.category = 'Please select a category.';
      }
    } else if (name === 'description') {
      if (!value.trim()) {
        fieldErrors.description = 'Description is required.';
      } else if (value.trim().length < 10) {
        fieldErrors.description = 'Description must be at least 10 characters.';
      }
    } else if (name === 'location') {
      if (!value.trim()) {
        fieldErrors.location = 'Location is required.';
      }
    } else if (name === 'date') {
      if (!value) {
        fieldErrors.date = 'Date is required.';
      } else if (!isValidDate(value)) {
        fieldErrors.date = 'Please enter a valid date.';
      } else if (value > getTodayDate()) {
        fieldErrors.date = 'Date cannot be in the future.';
      } else if (value < getNinetyDaysAgo()) {
        fieldErrors.date = 'Date cannot be more than 90 days in the past.';
      }
    }

    setErrors((current) => ({ ...current, ...fieldErrors }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm(formValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedReport(null);
      return;
    }

    const reportId = `LR-${crypto.randomUUID()}`;

    const report = {
      id: reportId,
      type: 'lost',
      title: formValues.title.trim(),
      category: formValues.category,
      description: formValues.description.trim(),
      location: formValues.location.trim(),
      date: formValues.date,
      status: 'open',
      userId: SAMPLE_USER_ID,
    };

    setSubmittedReport(report);
    setFormValues(EMPTY_FORM);
    setErrors({});
  }

  function handleReset() {
    setFormValues(EMPTY_FORM);
    setErrors({});
    setSubmittedReport(null);
  }

  const descriptionLength = formValues.description.length;
  const successMessageRef = useRef(null);

  // Scroll to success message when it appears
  if (submittedReport && successMessageRef.current) {
    successMessageRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  return (
    <section className="lost-items">
      <h1>Lost Items</h1>
      <p>Report an item you lost on campus so others can help you find it.</p>

      {submittedReport && (
        <div
          ref={successMessageRef}
          className="lost-items__confirmation"
          role="status"
          aria-live="polite"
        >
          <h2>Lost item reported successfully</h2>
          <p>
            Report <strong>{submittedReport.id}</strong> for{' '}
            <strong>{submittedReport.title}</strong> was posted with status{' '}
            <strong>{submittedReport.status}</strong>.
          </p>
          <p>Your report is now visible to others who can help you find your item.</p>
        </div>
      )}

      <h2>Report a lost item</h2>
      <p className="lost-items__note">Fields marked * are required.</p>

      <form className="lost-items__form" onSubmit={handleSubmit} noValidate>
        <div className="lost-items__field">
          <label htmlFor="lost-title">
            Item title <span aria-hidden="true">*</span>
          </label>
          <input
            id="lost-title"
            name="title"
            type="text"
            placeholder="e.g., Black Leather Wallet"
            value={formValues.title}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'lost-title-error' : undefined}
            maxLength="100"
            required
          />
          {errors.title && (
            <p className="lost-items__error" id="lost-title-error" role="alert">
              {errors.title}
            </p>
          )}
        </div>

        <div className="lost-items__field">
          <label htmlFor="lost-category">
            Category <span aria-hidden="true">*</span>
          </label>
          <select
            id="lost-category"
            name="category"
            value={formValues.category}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? 'lost-category-error' : undefined}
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
            <p className="lost-items__error" id="lost-category-error" role="alert">
              {errors.category}
            </p>
          )}
        </div>

        <div className="lost-items__field">
          <label htmlFor="lost-description">
            Description <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="lost-description"
            name="description"
            rows="4"
            placeholder="Describe the item in detail to help others identify it..."
            value={formValues.description}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description 
                ? 'lost-description-error' 
                : 'lost-description-hint'
            }
            maxLength="500"
            required
          />
          <p className="lost-items__hint" id="lost-description-hint">
            {descriptionLength}/500 characters (minimum 10 required)
          </p>
          {errors.description && (
            <p className="lost-items__error" id="lost-description-error" role="alert">
              {errors.description}
            </p>
          )}
        </div>

        <div className="lost-items__field">
          <label htmlFor="lost-location">
            Location where the item was lost <span aria-hidden="true">*</span>
          </label>
          <input
            id="lost-location"
            name="location"
            type="text"
            placeholder="e.g., Library 2nd floor, near the computers"
            value={formValues.location}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? 'lost-location-error' : undefined}
            required
          />
          {errors.location && (
            <p className="lost-items__error" id="lost-location-error" role="alert">
              {errors.location}
            </p>
          )}
        </div>

        <div className="lost-items__field">
          <label htmlFor="lost-date">
            Date the item was lost <span aria-hidden="true">*</span>
          </label>
          <input
            id="lost-date"
            name="date"
            type="date"
            min={ninetyDaysAgo}
            max={today}
            value={formValues.date}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? 'lost-date-error' : 'lost-date-hint'}
            required
          />
          <p className="lost-items__hint" id="lost-date-hint">
            Date must be within the last 90 days and cannot be in the future.
          </p>
          {errors.date && (
            <p className="lost-items__error" id="lost-date-error" role="alert">
              {errors.date}
            </p>
          )}
        </div>

        <div className="lost-items__actions">
          <button type="submit">Report lost item</button>
          <button type="button" onClick={handleReset} className="lost-items__reset">
            Clear form
          </button>
        </div>
      </form>
    </section>
  );
}
