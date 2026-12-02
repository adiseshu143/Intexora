import React from "react";
import styles from "./ProductSpecifications.module.scss";

export interface SpecificationItem {
  label: string;
  value: string;
}

interface ProductSpecificationsProps {
  specifications: SpecificationItem[];
}

export default function ProductSpecifications({ specifications }: ProductSpecificationsProps) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <tbody>
          {specifications.map((spec) => (
            <tr key={spec.label} className={styles.row}>
              <th scope="row" className={styles.labelCell}>
                {spec.label}
              </th>
              <td className={styles.valueCell}>{spec.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
