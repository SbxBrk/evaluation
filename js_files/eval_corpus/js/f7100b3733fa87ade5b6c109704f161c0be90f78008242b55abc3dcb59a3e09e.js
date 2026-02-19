
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return BigInt64Array;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 {

}
FuzzerInjectionPoint(6);
const v4 = new C3();
FuzzerInjectionPoint(7);
class C5 extends C3 {

    [v4] = v4;

    static ["d"];

}
FuzzerInjectionPoint(11);
const v8 = new Uint32Array(3127);
FuzzerInjectionPoint(12);
new BigInt64Array(f1);
FuzzerInjectionPoint(13);
function f10() {
FuzzerInjectionPoint(14);
    return v8;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
let v11 = undefined;
FuzzerInjectionPoint(17);
const v12 = f10();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(19);
let v13 = f10();
FuzzerInjectionPoint(20);
[v11,v13,...BigInt64Array] = v12;