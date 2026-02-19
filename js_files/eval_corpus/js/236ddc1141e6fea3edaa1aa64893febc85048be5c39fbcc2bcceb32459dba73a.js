
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [Infinity,-2.220446049250313e-16,-1.7976931348623157e+308,0.13741403237493066,-4.0,Infinity,0.17244922337130042,-2.805609005668798e+307];
FuzzerInjectionPoint(2);
const v3 = JSON.stringify({ a: v0 });
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    const v9 = {

        ...a6,

        type: v3,

        get f() {
FuzzerInjectionPoint(8);
            try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(9);
            return this;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v9;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4(f4, f4());