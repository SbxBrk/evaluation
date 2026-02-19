
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v10 = {

    p(a2, a3) {
FuzzerInjectionPoint(5);
        function f5(a6, a7) {
FuzzerInjectionPoint(6);
            return C0;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        constructor.toString = f5;
FuzzerInjectionPoint(9);
        const v8 = constructor();
FuzzerInjectionPoint(10);
        let v9;
FuzzerInjectionPoint(11);
        try { v9 = v8.read(constructor); } catch (e) {}
FuzzerInjectionPoint(12);
        return v9;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
v10.p();