
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
        let v9 = 1024;
FuzzerInjectionPoint(4);
        v9--;
FuzzerInjectionPoint(5);
        function f11(a12) {
FuzzerInjectionPoint(6);
            return a8;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v13 = Uint8ClampedArray !== f11;
FuzzerInjectionPoint(9);
        class C15 {

            static [512] = 16;

        }
FuzzerInjectionPoint(12);
        return { a: v13 };
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v17 = f5();
FuzzerInjectionPoint(15);
    return f5(v17, f5, v17);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v19 = f2?.constructor;
FuzzerInjectionPoint(18);
const v20 = v19?.call;
FuzzerInjectionPoint(19);
try { v20(-391.78510634204986); } catch (e) {}
FuzzerInjectionPoint(20);
let v22;
FuzzerInjectionPoint(21);
try { v22 = v19(169.97201588329722); } catch (e) {}
FuzzerInjectionPoint(22);
function F23(a25) {
FuzzerInjectionPoint(23);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v26 = new F23(-391.78510634204986);
FuzzerInjectionPoint(26);
v26.h;
FuzzerInjectionPoint(27);
new F23(-391.78510634204986);
FuzzerInjectionPoint(28);
const v29 = new F23(169.97201588329722);
FuzzerInjectionPoint(29);
v29.h = v29;
FuzzerInjectionPoint(30);
740934.4070037962 & 740934.4070037962;
FuzzerInjectionPoint(31);
const v32 = /\x3z/mgiy;
FuzzerInjectionPoint(32);
v32.e = v32;
FuzzerInjectionPoint(33);
const v33 = /(?<a>(?<b>(?<c>(?<d>.).).).)/ugi;
FuzzerInjectionPoint(34);
v33.unicode = v33;
FuzzerInjectionPoint(35);
("0A").split(F23, v22);