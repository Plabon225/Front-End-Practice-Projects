export const Language_Versions = {
    javascript: "18.15.0",
    typescript: "5.0.3",
    python: "3.10.0",
    java: "15.0.2",
    csharp: "15.0.10",
    php: "15.0.10",
};

export const Code_Snippets = {
    javascript: `\n// JavaScript Example\nfunction greet(name) {\n    return "Hello, " + name + "!";\n}\nconsole.log(greet("World"));`,
    typescript: `\n// TypeScript Example\nfunction greet(name: string): string {\n    return "Hello, " + name + "!";\n}\nconsole.log(greet("World"));`,
    python: `\n# Python Example\ndef greet(name):\n    return "Hello, " + name + "!"\nprint(greet("World"))`,
    java: `\n// Java Example\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(greet("World"));\n    }\n    public static String greet(String name) {\n        return "Hello, " + name + "!";\n    }\n}`,
    csharp: `\n// C# Example\nusing System;\nclass Program {\n    static void Main() {\n        Console.WriteLine(Greet("World"));\n    }\n    static string Greet(string name) {\n        return "Hello, " + name + "!";\n    }\n}`,
    php: `\n// PHP Example\n<?php\nfunction greet($name) {\n    return "Hello, " + $name + "!";\n}\necho greet("World");\n?>`,
}