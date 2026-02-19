
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    f2.caller = f2;
FuzzerInjectionPoint(5);
    const v6 = undefined ?? undefined;
FuzzerInjectionPoint(6);
    v6 ?? v6;
FuzzerInjectionPoint(7);
    let v10 = -(f2 * 23588);
FuzzerInjectionPoint(8);
    v10++;
FuzzerInjectionPoint(9);
    Array ?? Array;
FuzzerInjectionPoint(10);
    Array ?? Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v14 = f1();
FuzzerInjectionPoint(13);
v14 ?? v14;
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
[669.2592358573954,0.35928475471678833,1000.0,-1000000.0,5.0,1000000000.0,0.5093644159922341];
FuzzerInjectionPoint(18);