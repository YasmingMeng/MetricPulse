import CsvAnalyzer from "./components/csvAnalyzer";
import styles from "./analysis.module.css";

export default function AnalysisPage() {
  return (
    <section className={styles.analysis}>
      <CsvAnalyzer />
    </section>
  );
}
