
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = [775.5514882156469,957230.1357622806,-5.0,9.6136367849433,-3.0,-8.721078958019145,1000000000.0,0.12275104471789244,-3.0,-1.6336699861632183e+308];
FuzzerInjectionPoint(5);
const v4 = [NaN];
FuzzerInjectionPoint(6);
function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
    a7.with;
FuzzerInjectionPoint(8);
    const v21 = {

        b: a9,

        p(a12, a13, a14, a15) {
FuzzerInjectionPoint(11);
            a14[9] = a14;
FuzzerInjectionPoint(12);
            try { a15.p(a13, f0, a15, a13); } catch (e) {}
FuzzerInjectionPoint(13);
            f5(a9, a15, 129, this - a13);
FuzzerInjectionPoint(14);
            %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(15);
            const v19 = f5(a9, a15);
FuzzerInjectionPoint(16);
            let v20;
FuzzerInjectionPoint(17);
            try { v20 = v19.p(a9, a9, a9, v19); } catch (e) {}
FuzzerInjectionPoint(18);
            return v20;
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    return v21;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v22 = f5(v4, v3, 129, 2);
FuzzerInjectionPoint(24);
v22.g = v22;
FuzzerInjectionPoint(25);
v22.p(v3, v3, v3, v22);