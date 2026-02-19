
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [775.5514882156469,957230.1357622806,-5.0,9.6136367849433,-3.0,-8.721078958019145,1000000000.0,0.12275104471789244,-3.0,-1.6336699861632183e+308];
FuzzerInjectionPoint(2);
const v3 = [NaN];
FuzzerInjectionPoint(3);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
    a6.with;
FuzzerInjectionPoint(5);
    const v18 = {

        b: a8,

        p(a11, a12, a13, a14) {
FuzzerInjectionPoint(8);
            f4(a8, a14, 129, this - a12);
FuzzerInjectionPoint(9);
            %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(10);
            return f4(a8, a14);
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v18;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v19 = f4(v3, v2, 129, 2);
FuzzerInjectionPoint(16);
v19.p(v2, v2, v2, v19);