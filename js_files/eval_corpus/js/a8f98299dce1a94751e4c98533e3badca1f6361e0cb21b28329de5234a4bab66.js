
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new Uint32Array();
FuzzerInjectionPoint(4);
v2.constructor;
FuzzerInjectionPoint(5);
const v6 = new Float64Array();
FuzzerInjectionPoint(6);
v6.__proto__ = Uint32Array;
FuzzerInjectionPoint(7);
function F11(a13, a14, a15, a16) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F11();
FuzzerInjectionPoint(11);
const v19 = new Int8Array();
FuzzerInjectionPoint(12);
v19.join();
FuzzerInjectionPoint(13);
const v22 = new Int16Array(268435456);
FuzzerInjectionPoint(14);
v22.constructor;
FuzzerInjectionPoint(15);
[255,8,-4,1,1318086974];