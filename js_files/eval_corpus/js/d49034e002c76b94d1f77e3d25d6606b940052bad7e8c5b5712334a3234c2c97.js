
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(3);
    const v8 = {};
FuzzerInjectionPoint(4);
    v8.e = v8;
FuzzerInjectionPoint(5);
    const v10 = Array();
FuzzerInjectionPoint(6);
    const v12 = ({ __proto__: v10 }).concat();
FuzzerInjectionPoint(7);
    const v13 = v12?.__defineSetter__;
FuzzerInjectionPoint(8);
    try { new v13(v12, f0); } catch (e) {}
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
const v18 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(12);
v18[102] = 4.026631137069517e+307;
FuzzerInjectionPoint(13);
([-983.5358627331157,0.5495627215473591,-1000000.0,-0.5076567772789726,0.16127806890355467]).concat(v18);
FuzzerInjectionPoint(14);
/\11/msgiy;
FuzzerInjectionPoint(15);
1073741823 - 1073741823;
FuzzerInjectionPoint(16);
gc();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(21);
f0(f0, 1024);
FuzzerInjectionPoint(22);