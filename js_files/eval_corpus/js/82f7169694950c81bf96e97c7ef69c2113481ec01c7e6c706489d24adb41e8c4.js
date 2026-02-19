
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [775.5514882156469,957230.1357622806,-5.0,9.6136367849433,-3.0,-8.721078958019145,1000000000.0,0.12275104471789244,-3.0,-1.6336699861632183e+308];
FuzzerInjectionPoint(2);
const v3 = [0.7535277837738434,-3.0,1.0,0.11588252665030152,1000000000.0];
FuzzerInjectionPoint(3);
const v4 = [NaN];
FuzzerInjectionPoint(4);
function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
    a7[6] = a7;
FuzzerInjectionPoint(6);
    const v10 = a7.toString();
FuzzerInjectionPoint(7);
    const v21 = {

        ...v3,

        b: a9,

        p(a12, a13, a14, a15) {
FuzzerInjectionPoint(11);
            a14.copyWithin(v2, a8);
FuzzerInjectionPoint(12);
            f5(a9, a15, 129, this - a13);
FuzzerInjectionPoint(13);
            f5(a9, a15);
FuzzerInjectionPoint(14);
            %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(15);
            f5(a9, a15);
FuzzerInjectionPoint(16);
            return v10;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    return v21;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v22 = f5(v4, v2, 129, 2);
FuzzerInjectionPoint(22);
v22.p(v2, v2, v2, v22);