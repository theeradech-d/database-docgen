import { getServerData } from "@/actions/get-db-schema";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";

export const Route = createFileRoute("/")({ component: App });

function App() {
    const getData = useServerFn(getServerData);

    const { data } = useQuery({
        queryKey: ["db"],
        queryFn: () => getData(),
    });

    return (
        <div>
            {/* <pre>{JSON.stringify(data, null, 2)}</pre>` */}
            {data?.tables?.map((item: any) => (
                <SQLTable key={item.TABLE_NAME} data={item} />
            ))}
        </div>
    );
}

function SQLTable({ data }: any) {
    let TABLE_NAME = data.TABLE_NAME;
    if (TABLE_NAME == "companies_has_users") {
        TABLE_NAME = "roles_has_users";

        data.COLUMNS = data.COLUMNS.filter(
            (o: any) => o.COLUMN_NAME != "companyId"
        );
    }
    if (TABLE_NAME == "companies") {
        return <></>;
    }
    return (
        <div className="mb-6">
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th colSpan={5}>{TABLE_NAME}</th>
                    </tr>
                    <tr>
                        <th>COLUMN_NAME</th>
                        <th>DATA_TYPE</th>
                        <th>CHARACTER_MAXIMUM_LENGTH</th>
                        <th>IS_NULLABLE</th>
                        <th>COLUMN_DEFAULT</th>
                    </tr>
                </thead>
                <tbody>
                    {data.COLUMNS.map((COLUMN: any) => (
                        <tr key={COLUMN.column_name}>
                            <td>{COLUMN.column_name}</td>
                            <td>{COLUMN.data_type}</td>
                            <td>{COLUMN.character_maximum_length}</td>
                            <td>{COLUMN.is_nullable}</td>
                            <td>{COLUMN.column_default}</td>
                        </tr>
                    ))}
                    <tr>
                        <td colSpan={5}></td>
                    </tr>
                    <tr>
                        <td colSpan={5}></td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
