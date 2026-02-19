
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6() {
FuzzerInjectionPoint(2);
    return "tS";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C10 {

    static set e(a12) {
FuzzerInjectionPoint(6);
        let {"length":v13,...v14} = "function";
FuzzerInjectionPoint(7);
        Object.defineProperty(v14, "d", { writable: true, configurable: true, enumerable: true, value: v13 });
FuzzerInjectionPoint(8);
        a12["function"] += a12;
FuzzerInjectionPoint(9);
        const v15 = %WasmStruct();
FuzzerInjectionPoint(10);
    }

    4;

    #d = 257n;

    #f;

    static 268435456 = 4294967296n;

    static #b;

}
FuzzerInjectionPoint(17);
new C10();
FuzzerInjectionPoint(18);
new C10();
FuzzerInjectionPoint(19);
new C10();
FuzzerInjectionPoint(20);
const v21 = new String();
FuzzerInjectionPoint(21);
function f22(a23, a24) {
FuzzerInjectionPoint(22);
    new Uint8ClampedArray(257);
FuzzerInjectionPoint(23);
    return a23;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
v21.toString = f22;
FuzzerInjectionPoint(26);
const v28 = String.fromCodePoint(65536);
FuzzerInjectionPoint(27);
const v31 = Array(17601);
FuzzerInjectionPoint(28);
v31[11863] = v21;
FuzzerInjectionPoint(29);
v31[8697] = v28;
FuzzerInjectionPoint(30);
JSON.stringify(v31);