
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    g = "-5";

    b;

    static #e;

    static n(a5, a6) {
FuzzerInjectionPoint(6);
        let v7;
FuzzerInjectionPoint(7);
        try { v7 = a5.n(); } catch (e) {}
FuzzerInjectionPoint(8);
        "-5" instanceof v7;
FuzzerInjectionPoint(9);
        return this;
FuzzerInjectionPoint(10);
    }

    ["m"] = "m";

}
FuzzerInjectionPoint(13);
new C3();
FuzzerInjectionPoint(14);
new C3();
FuzzerInjectionPoint(15);
new C3();
FuzzerInjectionPoint(16);
new Map();
FuzzerInjectionPoint(17);
new Float32Array(118);
FuzzerInjectionPoint(18);
new BigInt64Array(2);
FuzzerInjectionPoint(19);
new Float32Array(872);
FuzzerInjectionPoint(20);
const v28 = new Int32Array(127);
FuzzerInjectionPoint(21);
function f29() {
FuzzerInjectionPoint(22);
    Uint8ClampedArray.d = Uint8ClampedArray;
FuzzerInjectionPoint(23);
    Array.name = Array;
FuzzerInjectionPoint(24);
    try { Array(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(25);
    const v34 = Array(122);
FuzzerInjectionPoint(26);
    v34[40] = v34;
FuzzerInjectionPoint(27);
    const v35 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(28);
    const v36 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(29);
    const v37 = { [v34]: v35, ...v36 };
FuzzerInjectionPoint(30);
    return 118;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
Object.defineProperty(v28, "toString", { enumerable: true, value: f29 });
FuzzerInjectionPoint(33);
v28[3] = v28;