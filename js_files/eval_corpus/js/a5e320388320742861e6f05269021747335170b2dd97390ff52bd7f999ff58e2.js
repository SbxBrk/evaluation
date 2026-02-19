
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array();
FuzzerInjectionPoint(2);
class C11 {

    #m(a13) {
FuzzerInjectionPoint(4);
        return {};
FuzzerInjectionPoint(5);
    }

    static #g;

}
FuzzerInjectionPoint(8);
C11.length;
FuzzerInjectionPoint(9);
const t7 = 0.6605149937330983;
FuzzerInjectionPoint(10);
t7.d = C11;
FuzzerInjectionPoint(11);
const v19 = C11?.constructor;
FuzzerInjectionPoint(12);
new v19();
FuzzerInjectionPoint(13);
const v21 = v19();
FuzzerInjectionPoint(14);
new C11();
FuzzerInjectionPoint(15);
const v23 = new C11();
FuzzerInjectionPoint(16);
let v24;
FuzzerInjectionPoint(17);
try { v24 = new v23(); } catch (e) {}
FuzzerInjectionPoint(18);
const v25 = v24?.constructor;
FuzzerInjectionPoint(19);
try { v25(); } catch (e) {}
FuzzerInjectionPoint(20);
const v29 = /w6/dvgi;
FuzzerInjectionPoint(21);
v29.lastIndex;
FuzzerInjectionPoint(22);
v29.sticky = v29;
FuzzerInjectionPoint(23);
const v32 = Array();
FuzzerInjectionPoint(24);
let v33;
FuzzerInjectionPoint(25);
try { v33 = v32.findLast(); } catch (e) {}
FuzzerInjectionPoint(26);
function f34() {
FuzzerInjectionPoint(27);
    function f35(a36) {
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    function f37(a38, a39, a40) {
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    const v41 = f37(0.6605149937330983, v33);
FuzzerInjectionPoint(32);
    let v42;
FuzzerInjectionPoint(33);
    try { v42 = v32(); } catch (e) {}
FuzzerInjectionPoint(34);
    class C43 {

        constructor(a45, a46) {
FuzzerInjectionPoint(36);
            try { v42["getUTCHours"]("getUTCHours", v41); } catch (e) {}
FuzzerInjectionPoint(37);
        }

        [v21] = f37;

        [0.6605149937330983];

    }
FuzzerInjectionPoint(41);
    const v49 = f35();
FuzzerInjectionPoint(42);
    v49 ?? v49;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f34();
FuzzerInjectionPoint(45);
f34();
FuzzerInjectionPoint(46);
%OptimizeMaglevOnNextCall(f34);
FuzzerInjectionPoint(47);
f34();