
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 1.821795989686298e+307;
FuzzerInjectionPoint(2);
class C2 {

    static {
FuzzerInjectionPoint(4);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
            try { ("toSorted").match(...v4); } catch (e) {}
FuzzerInjectionPoint(6);
            --v1;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

    static e;

}