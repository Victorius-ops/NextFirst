export async function GET() {
    return Response.json({
        value: process.env.MY_TEST_VALUE
    })
}