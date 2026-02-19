
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-1000000.0,0.9699199025882822,4.559530407355181,1000.0,1000000.0,1.2092161429432146e+308];
FuzzerInjectionPoint(2);
[1.0021600206915955e+308,Infinity,0.01689041204399544,-2.2656630994755704e+305,-1000000000000.0,1000000000.0,-5.0,-Infinity];
FuzzerInjectionPoint(3);
[0.376644702870892,2.2250738585072014e-308,-8.46401598054797,-29.303558165257414];
FuzzerInjectionPoint(4);
[5.523330693966015e+307,0.588898085522442,-1.0,-1.249348209958178e+308,NaN,NaN,604.1613222255223,-664082.1643596919];
FuzzerInjectionPoint(5);
[-4.0,805015.4813612963];
FuzzerInjectionPoint(6);
function f10() {
FuzzerInjectionPoint(7);
    Number.isFinite();
FuzzerInjectionPoint(8);
    const v16 = {

        [41803]: Infinity,

        a: "execution",

        c: Infinity,

        f: "execution",

        d: 41803,

        b: Infinity,

    };
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
let v17 = 16;
FuzzerInjectionPoint(18);
v17--;
FuzzerInjectionPoint(19);
function f19() {
FuzzerInjectionPoint(20);
    function f22(a23) {
FuzzerInjectionPoint(21);
        const v24 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(22);
        v24.a;
FuzzerInjectionPoint(23);
        [536870912,4] >> 45324;
FuzzerInjectionPoint(24);
        v24.a;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f22(-4294967295);
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f19();
FuzzerInjectionPoint(29);
f19();
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(31);
f19();