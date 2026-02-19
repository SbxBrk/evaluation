
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6(a7, a8) {
FuzzerInjectionPoint(2);
    a8 | a8;
FuzzerInjectionPoint(3);
    const v22 = {

        a: 268.873734168483,

        [-88391.56772274408](a11, a12, a13) {
FuzzerInjectionPoint(6);
            a12 + a11;
FuzzerInjectionPoint(7);
            return 7;
FuzzerInjectionPoint(8);
        },

        ["symbol"]: 268.873734168483,

        b: a8,

    };
FuzzerInjectionPoint(12);
    v22.b = v22;
FuzzerInjectionPoint(13);
    return v22;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v23 = f6();
FuzzerInjectionPoint(16);
v23.a;
FuzzerInjectionPoint(17);
f6();
FuzzerInjectionPoint(18);
const v26 = f6();
FuzzerInjectionPoint(19);
const v27 = [v26,-88391.56772274408,v26,v23,v26];
FuzzerInjectionPoint(20);
try { v27.fill(0.4329138982434244); } catch (e) {}
FuzzerInjectionPoint(21);
("number")[4];
FuzzerInjectionPoint(22);
[v26,"number"];
FuzzerInjectionPoint(23);
/[-123]V8/dgi;
FuzzerInjectionPoint(24);
/foo(?<=bar)baz/musi;
FuzzerInjectionPoint(25);
const v33 = /((\xed\xa0\x80))\x02/dvsgi;
FuzzerInjectionPoint(26);
v33.d = v33;
FuzzerInjectionPoint(27);
function f35() {
FuzzerInjectionPoint(28);
    const v36 = [536870912,4];
FuzzerInjectionPoint(29);
    v36[7] = 6.832527073193283;
FuzzerInjectionPoint(30);
    const v37 = v36[5];
FuzzerInjectionPoint(31);
    class C38 {

    }
FuzzerInjectionPoint(33);
    C38.length;
FuzzerInjectionPoint(34);
    const v40 = C38.toString();
FuzzerInjectionPoint(35);
    try { v40.codePointAt(v37); } catch (e) {}
FuzzerInjectionPoint(36);
    return v37 ?? v37;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
const v43 = f35();
FuzzerInjectionPoint(39);
v43 ?? v43;
FuzzerInjectionPoint(40);
const v45 = f35();
FuzzerInjectionPoint(41);
v45 ?? v45;
FuzzerInjectionPoint(42);
%OptimizeMaglevOnNextCall(f35);
FuzzerInjectionPoint(43);
f35();