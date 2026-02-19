
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v5 = 65537n;
FuzzerInjectionPoint(2);
v5--;
FuzzerInjectionPoint(3);
v5 % v5;
FuzzerInjectionPoint(4);
try { ("9007199254740992").localeCompare(v5); } catch (e) {}
FuzzerInjectionPoint(5);
("test")[2];
FuzzerInjectionPoint(6);
try { ("test").codePointAt(v5); } catch (e) {}
FuzzerInjectionPoint(7);
try { ("0").matchAll(1837962033n); } catch (e) {}
FuzzerInjectionPoint(8);
const v17 = BigInt64Array?.from;
FuzzerInjectionPoint(9);
try { new v17(-20810n); } catch (e) {}
FuzzerInjectionPoint(10);
new BigInt64Array(4096);
FuzzerInjectionPoint(11);
const v22 = new Uint32Array(6);
FuzzerInjectionPoint(12);
try { v22.copyWithin(v5, v5); } catch (e) {}
FuzzerInjectionPoint(13);
v22.buffer = v22;
FuzzerInjectionPoint(14);
new Uint32Array(941);
FuzzerInjectionPoint(15);
class C28 {

}
FuzzerInjectionPoint(17);
C28.name = C28;
FuzzerInjectionPoint(18);
try { new C28(); } catch (e) {}
FuzzerInjectionPoint(19);
class C30 extends C28 {

}
FuzzerInjectionPoint(21);
function f31(a32, a33) {
FuzzerInjectionPoint(22);
    a33 ?? a33;
FuzzerInjectionPoint(23);
    const v40 = {

        e: C30,

        ["a"](a36, a37, a38, a39) {
FuzzerInjectionPoint(26);
        },

    };
FuzzerInjectionPoint(28);
    function f41(a42) {
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    class C43 extends f41 {

        [30402n];

        [v40];

    }
FuzzerInjectionPoint(34);
    const v44 = v40.e;
FuzzerInjectionPoint(35);
    let v45;
FuzzerInjectionPoint(36);
    try { v45 = v44.call(); } catch (e) {}
FuzzerInjectionPoint(37);
    v45 ?? v45;
FuzzerInjectionPoint(38);
    const v47 = new v44();
FuzzerInjectionPoint(39);
    const v48 = v47?.constructor;
FuzzerInjectionPoint(40);
    try { new v48(); } catch (e) {}
FuzzerInjectionPoint(41);
    return a33;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
const v50 = f31();
FuzzerInjectionPoint(44);
v50 ?? v50;
FuzzerInjectionPoint(45);
f31();
FuzzerInjectionPoint(46);
%OptimizeMaglevOnNextCall(f31);
FuzzerInjectionPoint(47);
f31();