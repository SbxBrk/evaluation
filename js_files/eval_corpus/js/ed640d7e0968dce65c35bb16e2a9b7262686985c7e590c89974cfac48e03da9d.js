
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
try { C2(); } catch (e) {}
FuzzerInjectionPoint(4);
try { C2(); } catch (e) {}
FuzzerInjectionPoint(5);
new C2();
FuzzerInjectionPoint(6);
-1000000.0 >>> -1000000.0;
FuzzerInjectionPoint(7);
function F9(a11, a12, a13) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
C2.f = C2;
FuzzerInjectionPoint(11);
new F9();
FuzzerInjectionPoint(12);
(-11).toString();
FuzzerInjectionPoint(13);
[];
FuzzerInjectionPoint(14);
[0.8055844466669667,-769.3646135192471,679.5056154917615,-2.2250738585072014e-308,1000000000.0,1000.0,1000000000000.0];
FuzzerInjectionPoint(15);
Float32Array.d = 3354;
FuzzerInjectionPoint(16);
3354 ?? 3354;
FuzzerInjectionPoint(17);
const v25 = new BigUint64Array();
FuzzerInjectionPoint(18);
function f26() {
FuzzerInjectionPoint(19);
    function f27(a28) {
FuzzerInjectionPoint(20);
        return a28;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f27.toString();
FuzzerInjectionPoint(23);
    23588 >>> 23588;
FuzzerInjectionPoint(24);
    const v32 = v25.length;
FuzzerInjectionPoint(25);
    v32 >>> v32;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f26();
FuzzerInjectionPoint(28);
f26();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f26);
FuzzerInjectionPoint(30);
f26();