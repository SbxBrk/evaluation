
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    for (const v4 in v1) {
FuzzerInjectionPoint(4);
        const v5 = Array[v4];
FuzzerInjectionPoint(5);
        v5 ?? v5;
FuzzerInjectionPoint(6);
        v5 ?? v5;
FuzzerInjectionPoint(7);
        class C9 {

            c = -2.2250738585072014e-308;

        }
FuzzerInjectionPoint(10);
        const v10 = C9?.constructor;
FuzzerInjectionPoint(11);
        try { new v10(Uint16Array); } catch (e) {}
FuzzerInjectionPoint(12);
        const v12 = new C9();
FuzzerInjectionPoint(13);
        [v12];
FuzzerInjectionPoint(14);
        3n & 3n;
FuzzerInjectionPoint(15);
        7 >= 7;
FuzzerInjectionPoint(16);
        try { Int8Array.bind(v4); } catch (e) {}
FuzzerInjectionPoint(17);
        const v20 = new Int8Array(7);
FuzzerInjectionPoint(18);
        let v22;
FuzzerInjectionPoint(19);
        try { v22 = Uint32Array.apply(Uint32Array, v20); } catch (e) {}
FuzzerInjectionPoint(20);
        v22 ?? v22;
FuzzerInjectionPoint(21);
        new Date(v4);
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return Array;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f2();
FuzzerInjectionPoint(26);
f2();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(28);
f2();