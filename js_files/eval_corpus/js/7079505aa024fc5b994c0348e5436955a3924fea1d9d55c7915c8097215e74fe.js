
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new Float32Array(F1);
FuzzerInjectionPoint(5);
class C5 {

    static toString(a7, a8) {
FuzzerInjectionPoint(7);
        try { this.toString(a8, v4); } catch (e) {}
FuzzerInjectionPoint(8);
        let {...v10} = a7;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v11 = new C5();
FuzzerInjectionPoint(12);
const v12 = v11.constructor;
FuzzerInjectionPoint(13);
try { v12.propertyIsEnumerable(v12); } catch (e) {}