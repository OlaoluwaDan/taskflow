import { Link } from "react-router-dom";
import "./Landing.css";

const features = [
  ["✓", "Task management", "Create, edit, organise and complete tasks in one workspace."],
  ["▦", "Calendar and due dates", "Add due dates and use the calendar to see upcoming work and plan ahead."],
  ["⚑", "Priority levels", "Choose low, medium or high priority to identify which tasks need attention."],
  ["⌕", "Search, filter and sort", "Find tasks quickly by searching, filtering and changing their display order."],
  ["↗", "History and progress", "Review completed tasks and see whether they were early, on time or late when dates are available."],
  ["▤", "Completed and archive", "Keep finished tasks separate and archive tasks you want to keep."],
  ["↶", "Recycle bin", "Restore deleted tasks when possible or permanently remove them."],
  ["☼", "Personal settings", "Adjust available settings, including the light and dark appearance."]
];

const steps = [
  ["01", "Create your account", "Register for your own TaskFlow account and sign in."],
  ["02", "Add and organise tasks", "Write down what you need to do, set due dates and choose priorities."],
  ["03", "Track your progress", "Complete tasks, check your calendar and review your history."]
];

const appPages = [
  ["▦", "Dashboard", "See your tasks at a glance.", "/dashboard"],
  ["▣", "Calendar", "View tasks by due date.", "/calendar"],
  ["✓", "Completed", "Review finished tasks.", "/completed"],
  ["↗", "History", "Review your progress.", "/history"],
  ["▤", "Archive", "Keep tasks for later.", "/archive"],
  ["↶", "Recycle bin", "Restore deleted tasks.", "/recycle"],
  ["⚙", "Settings", "Manage your preferences.", "/settings"]
];

export default function Landing() {
  return (
    <main className="tf-landing">
      <header className="tf-nav">
        <Link className="tf-brand" to="/"><span className="tf-brand-mark">✓</span>TaskFlow</Link>
        <nav className="tf-nav-actions">
          <a href="#features">Features</a>
          <a href="#pages">App pages</a>
          <a href="#how-it-works">How it works</a>
          <Link to="/login">Log in</Link>
          <Link className="tf-button tf-button-small" to="/register">Sign up</Link>
        </nav>
      </header>

      <section className="tf-hero">
        <div>
          <span className="tf-eyebrow">A clearer way to get things done</span>
          <h1>Bring your tasks together. <span>Make progress every day.</span></h1>
          <p className="tf-hero-description">TaskFlow is a task-organising workspace that helps you keep track of what you need to do, when it is due and how you are getting on. Plan your work in one place and make your next step clearer.</p>
          <div className="tf-hero-actions">
            <Link className="tf-button" to="/register">Get started →</Link>
            <Link className="tf-secondary-button" to="/login">I already have an account</Link>
          </div>
          <div className="tf-hero-points"><span>✓ Organise tasks</span><span>✓ Plan due dates</span><span>✓ Review progress</span></div>
        </div>
        <div className="tf-preview">
          <div className="tf-preview-top"><div><span className="tf-preview-label">YOUR WORKSPACE</span><h2>Today at a glance</h2></div><span className="tf-preview-check">✓</span></div>
          <div className="tf-preview-summary"><div><strong>Stay organised</strong><span>Keep your next steps in view</span></div><span className="tf-summary-pill">My tasks</span></div>
          <div className="tf-preview-task"><span className="tf-task-check">✓</span><div><strong>Plan your week</strong><small>Completed</small></div><span className="tf-task-status">Done</span></div>
          <div className="tf-preview-task"><span className="tf-task-empty"></span><div><strong>Review your priorities</strong><small>Personal task</small></div><span className="tf-priority">High</span></div>
          <div className="tf-preview-task"><span className="tf-task-empty"></span><div><strong>Prepare for tomorrow</strong><small>Upcoming</small></div><span className="tf-task-date">Tomorrow</span></div>
          <div className="tf-preview-bottom"><span>Tasks, dates and progress</span><span>TaskFlow</span></div>
        </div>
      </section>

      <section className="tf-intro-band">
        <div><strong>One place for your to-do list</strong><span>Keep current tasks, upcoming work and finished tasks organised.</span></div>
        <div><strong>A clearer view of deadlines</strong><span>Use due dates and the calendar to plan what is ahead.</span></div>
        <div><strong>A way to look back</strong><span>Review completed work and deadline performance.</span></div>
      </section>

      <section className="tf-features" id="features">
        <div className="tf-section-heading"><span className="tf-eyebrow">Explore TaskFlow</span><h2>More than a simple to-do list</h2><p>TaskFlow brings useful task tools together, helping you organise your work from start to finish.</p></div>
        <div className="tf-feature-grid">{features.map(([icon,title,description],i)=><article className="tf-feature-card" key={title}><div className="tf-feature-card-top"><span className="tf-feature-icon">{icon}</span><span className="tf-feature-number">0{i+1}</span></div><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="tf-pages" id="pages">
        <div className="tf-section-heading"><span className="tf-eyebrow">Go to a section</span><h2>Explore the TaskFlow pages</h2><p>Use these shortcuts to open a section of the app. You may be asked to log in first.</p></div>
        <div className="tf-page-grid">
          {appPages.map(([icon,title,description,path]) => (
            <Link className="tf-page-card" to={path} key={path}>
              <span className="tf-page-icon">{icon}</span>
              <span className="tf-page-card-copy"><strong>{title}</strong><small>{description}</small></span>
              <span className="tf-page-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="tf-how" id="how-it-works">
        <div className="tf-section-heading"><span className="tf-eyebrow">A simple routine</span><h2>How TaskFlow works</h2><p>Start with what you need to do, then use your workspace to stay on top of it.</p></div>
        <div className="tf-steps">{steps.map(([n,t,d])=><article key={n}><span className="tf-step-number">{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>

      <section className="tf-detail-section">
        <div className="tf-detail-copy"><span className="tf-eyebrow">Stay in control</span><h2>Your tasks stay organised as they change</h2><p>Plans can change. TaskFlow gives you places to keep track of different stages of your work.</p>
          <ul><li><strong>Current tasks:</strong> keep the work you are doing easy to find.</li><li><strong>Completed:</strong> review tasks you have finished.</li><li><strong>Archive:</strong> put away tasks you want to keep but do not need in your active list.</li><li><strong>Recycle bin:</strong> restore deleted tasks or permanently remove them.</li></ul>
        </div>
        <div className="tf-detail-panel"><div className="tf-panel-heading">Your task workflow <span>●●●</span></div>
          <div className="tf-workflow-item"><span className="tf-workflow-icon">○</span><div><strong>Current tasks</strong><small>Work you are planning or doing</small></div><span>→</span></div>
          <div className="tf-workflow-item"><span className="tf-workflow-icon tf-workflow-done">✓</span><div><strong>Completed</strong><small>Work you have finished</small></div><span>✓</span></div>
          <div className="tf-workflow-item"><span className="tf-workflow-icon">▤</span><div><strong>Archive</strong><small>Tasks saved for later reference</small></div><span>→</span></div>
          <div className="tf-workflow-item"><span className="tf-workflow-icon">↶</span><div><strong>Recycle bin</strong><small>Tasks you may want to recover</small></div><span>→</span></div>
        </div>
      </section>

      <section className="tf-faq"><div className="tf-section-heading"><span className="tf-eyebrow">Good to know</span><h2>Frequently asked questions</h2></div>
        <div className="tf-faq-list">
          <article><h3>Do I need an account?</h3><p>Yes. Create an account or log in to access your personal task workspace.</p></article>
          <article><h3>Can I plan deadlines?</h3><p>Yes. Add due dates to tasks and view scheduled work in the calendar.</p></article>
          <article><h3>Can I recover a deleted task?</h3><p>Tasks in the recycle bin can be restored unless permanently deleted.</p></article>
          <article><h3>Can I review my performance?</h3><p>The History page helps you review completed tasks and deadline performance when the required dates are available.</p></article>
        </div>
      </section>

      <section className="tf-cta"><span className="tf-eyebrow">Start organising today</span><h2>Ready to make your to-do list easier to manage?</h2><p>Create your TaskFlow account and bring your tasks, plans and progress together.</p><Link className="tf-button tf-button-light" to="/register">Create your account →</Link><div className="tf-cta-login">Already registered? <Link to="/login">Log in here</Link>.</div></section>
      <footer className="tf-footer"><Link className="tf-brand" to="/"><span className="tf-brand-mark">✓</span>TaskFlow</Link><span>Plan clearly. Make progress.</span><div><a href="#features">Features</a><a href="#pages">App pages</a><Link to="/login">Log in</Link><Link to="/register">Sign up</Link></div></footer>
    </main>
  );
}
