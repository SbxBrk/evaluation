
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array();
FuzzerInjectionPoint(2);
const t1 = [];
FuzzerInjectionPoint(3);
t1[10] = [-26408];
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    BigUint64Array.name;
FuzzerInjectionPoint(6);
    try { (0).findIndex(); } catch (e) {}
FuzzerInjectionPoint(7);
    let v12 = -4294967295;
FuzzerInjectionPoint(8);
    v12++;
FuzzerInjectionPoint(9);
    function f14(a15) {
FuzzerInjectionPoint(10);
        return v12;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f8();
FuzzerInjectionPoint(14);
%PrepareFunctionForOptimization(f8);
FuzzerInjectionPoint(15);
function f17(a18) {
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(18);
f8();
FuzzerInjectionPoint(19);
const v21 = new Date(Uint16Array);
FuzzerInjectionPoint(20);
v21.setMilliseconds();
FuzzerInjectionPoint(21);
Date();
FuzzerInjectionPoint(22);