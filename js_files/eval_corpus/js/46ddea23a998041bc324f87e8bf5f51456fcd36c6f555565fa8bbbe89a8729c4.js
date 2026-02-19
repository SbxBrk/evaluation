
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v3 = [775.5514882156469,957230.1357622806,-5.0,9.6136367849433,-3.0,-8.721078958019145,1000000000.0,0.12275104471789244,-3.0,-1.6336699861632183e+308];
FuzzerInjectionPoint(3);
const v4 = [NaN];
FuzzerInjectionPoint(4);
function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
    a7.value;
FuzzerInjectionPoint(6);
    const v19 = {

        b: a9,

        p(a12, a13, a14, a15) {
FuzzerInjectionPoint(9);
            f5(a9, a15, 129, this - a13);
FuzzerInjectionPoint(10);
            %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(11);
            f5(a9, a15);
FuzzerInjectionPoint(12);
            return a6;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v19;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v20 = f5(v4, v3, 129, 2);
FuzzerInjectionPoint(18);
v20.p(129, 129, v0, 129);
FuzzerInjectionPoint(19);
v20.p(v3, v3, v3, v20);