
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakSet();
FuzzerInjectionPoint(2);
function f7() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C9 extends f8 {

}
FuzzerInjectionPoint(8);
C9[268435441];
FuzzerInjectionPoint(9);
C9 ?? C9;
FuzzerInjectionPoint(10);
const v12 = {};
FuzzerInjectionPoint(11);
v12.g = v12;
FuzzerInjectionPoint(12);
const v14 = new Uint32Array();
FuzzerInjectionPoint(13);
v14.slice();
FuzzerInjectionPoint(14);
new Uint32Array();
FuzzerInjectionPoint(15);
function f19() {
FuzzerInjectionPoint(16);
    const v20 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(17);
    v20.unshift(-353980.3709317227);
FuzzerInjectionPoint(18);
    for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(19);
        const v23 = v20[v22];
FuzzerInjectionPoint(20);
        v23 === v23;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f19();
FuzzerInjectionPoint(24);
f19();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(26);
f19();