
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
class C4 extends C3 {

}

function F9(a11, a12, a13) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    a13.name = a13;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v14 = %WasmArray();
FuzzerInjectionPoint(10);
const v15 = new F9("f", "f", C4);
FuzzerInjectionPoint(11);
const v16 = v15.constructor;
FuzzerInjectionPoint(12);
try { new v16(268435440, 268435440, v14); } catch (e) {}
FuzzerInjectionPoint(13);
-9.33170269049412e+307 >>> -9.33170269049412e+307;