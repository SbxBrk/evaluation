
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = [128,-10,1820905116,268435456,-1922898899,-12,-9,61407,0];
FuzzerInjectionPoint(5);
v4.__proto__ = F1;
FuzzerInjectionPoint(6);
new Int32Array(v4);
FuzzerInjectionPoint(7);
function f7(a8, a9) {
FuzzerInjectionPoint(8);
    return arguments;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f7();
FuzzerInjectionPoint(11);
v11[0] = v11;
FuzzerInjectionPoint(12);
Reflect.construct(Int32Array, [1885314699]);
FuzzerInjectionPoint(13);