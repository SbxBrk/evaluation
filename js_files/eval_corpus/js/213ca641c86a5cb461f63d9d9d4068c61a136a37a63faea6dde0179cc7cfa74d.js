
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 extends f0 {

}
FuzzerInjectionPoint(5);
new C1();
FuzzerInjectionPoint(6);
new C1();
FuzzerInjectionPoint(7);
new BigUint64Array();
FuzzerInjectionPoint(8);
new Int8Array();
FuzzerInjectionPoint(9);
new Int32Array();
FuzzerInjectionPoint(10);
function f13() {
FuzzerInjectionPoint(11);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(12);
    for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(13);
        const v17 = v15 == 0;
FuzzerInjectionPoint(14);
        const v18 = { done: v17 };
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f13();
FuzzerInjectionPoint(18);
class C20 {

}
FuzzerInjectionPoint(20);
class C21 {

}
FuzzerInjectionPoint(22);
f13();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(24);
f13();