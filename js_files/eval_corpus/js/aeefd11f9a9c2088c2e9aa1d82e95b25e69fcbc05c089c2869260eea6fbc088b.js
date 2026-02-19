
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v7 = {

        o(a3, a4, a5, a6) {
FuzzerInjectionPoint(4);
            return a6;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = [1.7804807713187003,-1000000.0,719947.4076614247,1000.0,4.0,-5.0,NaN,0.29490544784293715,NaN,-495915.8389627942];
FuzzerInjectionPoint(10);
try { JSON.stringify(268435441, f0, v8); } catch (e) {}