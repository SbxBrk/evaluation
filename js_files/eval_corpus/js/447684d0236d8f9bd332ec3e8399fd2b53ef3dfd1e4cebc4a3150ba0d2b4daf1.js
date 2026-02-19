
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    const v6 = Array(122);
FuzzerInjectionPoint(5);
    const v7 = /((x)(x)(x)\4*)/miy;
FuzzerInjectionPoint(6);
    function f8() {
FuzzerInjectionPoint(7);
        C0 >>> a3;
FuzzerInjectionPoint(8);
        return f2;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    function f10(a11) {
FuzzerInjectionPoint(11);
        return f10;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    Object.defineProperty(v7, "maximumSignificantDigits", { enumerable: true, get: f8, set: f10 });
FuzzerInjectionPoint(14);
    const v12 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(15);
    ({ __proto__: v6, ...v12 }).toLocaleString(Array, v7);
FuzzerInjectionPoint(16);
    return C0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
try { f2(256n); } catch (e) {}