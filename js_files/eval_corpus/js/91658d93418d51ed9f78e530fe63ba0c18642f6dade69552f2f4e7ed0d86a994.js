
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("a").__proto__;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
        const v13 = {

            ...a8,

            get f() {
FuzzerInjectionPoint(7);
                try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(8);
            },

        };
FuzzerInjectionPoint(10);
        return v13;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f6(-15n, f6(-15n, a4, v1));
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(15);
v1.toLocaleUpperCase();
FuzzerInjectionPoint(16);
class C20 extends Set {

}