
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint8Array.toString = f1;
FuzzerInjectionPoint(5);
const v7 = [f1,f1,f1,f1,f1];
FuzzerInjectionPoint(6);
const v10 = new Proxy(v7, {});
FuzzerInjectionPoint(7);
class C11 {

    constructor(a13, a14, a15) {
FuzzerInjectionPoint(9);
        v10[a14];
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v17 = new C11(-58621, 6);
FuzzerInjectionPoint(13);
const v18 = v17.constructor;
FuzzerInjectionPoint(14);
try { new v18(16n, Uint8Array); } catch (e) {}