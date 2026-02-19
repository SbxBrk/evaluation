
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8ClampedArray.valueOf();
FuzzerInjectionPoint(2);
!Uint8ClampedArray;
FuzzerInjectionPoint(3);
1000 | 1000;
FuzzerInjectionPoint(4);
new Uint16Array();
FuzzerInjectionPoint(5);
gc.name;
FuzzerInjectionPoint(6);
gc.g = gc;
FuzzerInjectionPoint(7);
"async" == "async";
FuzzerInjectionPoint(8);
const v13 = gc({ execution: "async" });
FuzzerInjectionPoint(9);
function f14(a15, a16, a17) {
FuzzerInjectionPoint(10);
    ({ h: v13 }).h;
FuzzerInjectionPoint(11);
    return a17;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v20 = f14();
FuzzerInjectionPoint(14);
v20 ?? v20;
FuzzerInjectionPoint(15);
v20 ?? v20;
FuzzerInjectionPoint(16);
%PrepareFunctionForOptimization(f14);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f14);
FuzzerInjectionPoint(18);
const v23 = f14();
FuzzerInjectionPoint(19);
v23 ?? v23;
FuzzerInjectionPoint(20);
v23 ?? v23;
FuzzerInjectionPoint(21);