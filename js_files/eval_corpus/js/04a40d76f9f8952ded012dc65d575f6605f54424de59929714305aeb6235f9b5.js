
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = [0];
FuzzerInjectionPoint(3);
    try { v3.findLastIndex(v3, f1); } catch (e) {}
FuzzerInjectionPoint(4);
    128n ** 128n;
FuzzerInjectionPoint(5);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
const v11 = new Set();
FuzzerInjectionPoint(11);
let [v12] = v11;
FuzzerInjectionPoint(12);
const v13 = {};
FuzzerInjectionPoint(13);
try {
FuzzerInjectionPoint(14);
} catch(e14) {
FuzzerInjectionPoint(15);
    e14.constructor;
FuzzerInjectionPoint(16);
    const v16 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(17);
    v16 != v16;
FuzzerInjectionPoint(18);
    function F18() {
FuzzerInjectionPoint(19);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
        this.e = -11852;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    F18();
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
class C25 extends Date {

}
FuzzerInjectionPoint(26);
class C27 {

}
FuzzerInjectionPoint(28);
function f28(a29, a30) {
FuzzerInjectionPoint(29);
    return f28;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
({}).propertyIsEnumerable();
FuzzerInjectionPoint(32);
gc();
FuzzerInjectionPoint(33);
let v36 = undefined;
FuzzerInjectionPoint(34);
v36 = Set;
FuzzerInjectionPoint(35);
257 + 257;