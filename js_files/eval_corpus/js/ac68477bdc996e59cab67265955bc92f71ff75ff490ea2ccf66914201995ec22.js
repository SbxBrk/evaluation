
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
WeakSet[Symbol.toPrimitive] = Symbol;
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    const v6 = { [WeakSet]: a5 };
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v9 = new Uint8Array(255);
FuzzerInjectionPoint(6);
v9.find(f3);
FuzzerInjectionPoint(7);
const v13 = new SharedArrayBuffer();
FuzzerInjectionPoint(8);
const v14 = `
FuzzerInjectionPoint(9);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(10);
`;
FuzzerInjectionPoint(11);
JSON.parse(JSON.stringify({ arguments: v13, maxByteLength: 1073741824, type: v14, execution: 1073741824 }));
FuzzerInjectionPoint(12);