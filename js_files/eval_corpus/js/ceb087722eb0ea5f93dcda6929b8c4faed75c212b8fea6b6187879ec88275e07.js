
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[2.220446049250313e-16,-4.0,1000000000.0,140.87970149730995,412.0040667062758,4.0,-108.9135621945137,-1.5645345025673247];
FuzzerInjectionPoint(2);
[0.8055844466669667,-769.3646135192471,679.5056154917615,-2.2250738585072014e-308,1000000000.0,1000.0,1000000000000.0];
FuzzerInjectionPoint(3);
try { Float32Array(); } catch (e) {}
FuzzerInjectionPoint(4);
const v8 = new Float32Array();
FuzzerInjectionPoint(5);
const v10 = new BigUint64Array();
FuzzerInjectionPoint(6);
-50997 - -50997;
FuzzerInjectionPoint(7);
function f13() {
FuzzerInjectionPoint(8);
    function f14(a15) {
FuzzerInjectionPoint(9);
        return a15;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const t10 = f14.constructor;
FuzzerInjectionPoint(12);
    t10();
FuzzerInjectionPoint(13);
    const v18 = v10.length;
FuzzerInjectionPoint(14);
    v18 >>> v18;
FuzzerInjectionPoint(15);
    const v20 = v18 - v18;
FuzzerInjectionPoint(16);
    v20 / v20;
FuzzerInjectionPoint(17);
    v8.copyWithin(-50997, 3354, v18);
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f13();
FuzzerInjectionPoint(20);
f13();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(22);
f13();
FuzzerInjectionPoint(23);