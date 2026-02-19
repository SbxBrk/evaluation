
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -1.7976931348623157e+308;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
v0 + v0;
FuzzerInjectionPoint(4);
const v24 = {

    toString(a6, a7, a8, a9) {
FuzzerInjectionPoint(6);
        a8--;
FuzzerInjectionPoint(7);
        const v11 = this.__defineGetter__;
FuzzerInjectionPoint(8);
        try { v11(a9, a6); } catch (e) {}
FuzzerInjectionPoint(9);
        function f13(a14, a15, a16, a17) {
FuzzerInjectionPoint(10);
            const v18 = a17 ?? a17;
FuzzerInjectionPoint(11);
            v18 ?? v18;
FuzzerInjectionPoint(12);
            const v21 = ({ ...this }).testRunner;
FuzzerInjectionPoint(13);
            try { v21.quit(); } catch (e) {}
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f13.arguments = f13;
FuzzerInjectionPoint(16);
        f13();
FuzzerInjectionPoint(17);
    },

};
FuzzerInjectionPoint(19);
v24.toString();