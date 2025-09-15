import { default as ts, factory } from "https://esm.sh/typescript@5.9.2"

const sourceFile = factory.createSourceFile(
    [
        factory.createVariableStatement(
            undefined,
            factory.createVariableDeclarationList(
                [
                    factory.createVariableDeclaration(
                        factory.createIdentifier("a"),
                        undefined,
                        factory.createKeywordTypeNode(ts.SyntaxKind.StringKeyword),
                        factory.createStringLiteral("Hello, World!"),
                    )
                ],
                ts.NodeFlags.Const,
            ),
        )
    ],
    factory.createToken(ts.SyntaxKind.EndOfFileToken),
    ts.NodeFlags.None,
)

const printer = ts.createPrinter()
const res = printer.printFile(sourceFile)

console.log(res)
