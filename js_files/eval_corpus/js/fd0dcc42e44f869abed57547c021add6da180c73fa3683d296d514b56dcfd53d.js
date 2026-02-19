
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
    a7[1];
FuzzerInjectionPoint(6);
    const v11 = ~a9;
FuzzerInjectionPoint(7);
    const v22 = {

        c: 129,

        ...v3,

        b: a9,

        p(a13, a14, a15, a16) {
FuzzerInjectionPoint(12);
            try { a14(a9); } catch (e) {}
FuzzerInjectionPoint(13);
            f5(v11, a16, 129, this - a14);
FuzzerInjectionPoint(14);
            f5(v11, a16);
FuzzerInjectionPoint(15);
            %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(16);
            f5(v11, a16);
FuzzerInjectionPoint(17);
            return a6;
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    v22[4];
FuzzerInjectionPoint(21);
    return v22;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v24 = f5(v4, v2, 129, 2);
FuzzerInjectionPoint(24);
v24.p(v2, v2, v2, v24);