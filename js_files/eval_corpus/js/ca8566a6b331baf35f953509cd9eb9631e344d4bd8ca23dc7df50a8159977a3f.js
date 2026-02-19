
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.0,0.06486430644501728];
FuzzerInjectionPoint(2);
const v1 = [1000.0];
FuzzerInjectionPoint(3);
const v2 = [989.2084304803377,-0.0,0.0,490286.6916194109,-108117.57388860604,1.2229792628623187e+308,2.519845841319338];
FuzzerInjectionPoint(4);
4294967297 * 4294967297;
FuzzerInjectionPoint(5);
let v6 = 5;
FuzzerInjectionPoint(6);
v6--;
FuzzerInjectionPoint(7);
class C8 {

    static toString(a10, a11, a12) {
FuzzerInjectionPoint(9);
        this[v2] ??= v6;
FuzzerInjectionPoint(10);
        a11.length = 4294967297;
FuzzerInjectionPoint(11);
        function F13(a15, a16) {
FuzzerInjectionPoint(12);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
            this.g = a16;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        new F13(13630, v0);
FuzzerInjectionPoint(16);
        new F13(a12, v1);
FuzzerInjectionPoint(17);
        const v19 = new F13(a12, a11);
FuzzerInjectionPoint(18);
        return v19;
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
try { new C8(); } catch (e) {}
FuzzerInjectionPoint(22);
new C8();
FuzzerInjectionPoint(23);
new C8();
FuzzerInjectionPoint(24);
new C8();
FuzzerInjectionPoint(25);
function f24() {
FuzzerInjectionPoint(26);
    return {};
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
let v26 = f24();
FuzzerInjectionPoint(29);
const v27 = [-865879.4747004735];
FuzzerInjectionPoint(30);
function f28() {
FuzzerInjectionPoint(31);
    const v30 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(32);
    const v31 = v30.at();
FuzzerInjectionPoint(33);
    v31 != v31;
FuzzerInjectionPoint(34);
    for (let v33 = 0; v33 < 5; v33++) {
FuzzerInjectionPoint(35);
        const v34 = v30[v33];
FuzzerInjectionPoint(36);
        v26--;
FuzzerInjectionPoint(37);
        const v36 = [v34];
FuzzerInjectionPoint(38);
        try { v36.slice(v36, v30); } catch (e) {}
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    function f39(a40) {
FuzzerInjectionPoint(41);
        a40 ?? a40;
FuzzerInjectionPoint(42);
        const v45 = {

            a: -4294967295,

            a: -163530867,

            ...v27,

            get f() {
FuzzerInjectionPoint(47);
            },

            set b(a44) {
FuzzerInjectionPoint(49);
                super[a44] = this;
FuzzerInjectionPoint(50);
            },

        };
FuzzerInjectionPoint(52);
        v45[0] = v45;
FuzzerInjectionPoint(53);
        v45[0] = v45;
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
    f39();
FuzzerInjectionPoint(56);
    let v48;
FuzzerInjectionPoint(57);
    try { v48 = new Symbol(); } catch (e) {}
FuzzerInjectionPoint(58);
    v48 ?? v48;
FuzzerInjectionPoint(59);
    new Uint8ClampedArray(1);
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
try { f28(); } catch (e) {}
FuzzerInjectionPoint(62);
f28();
FuzzerInjectionPoint(63);
f28();
FuzzerInjectionPoint(64);
%OptimizeMaglevOnNextCall(f28);
FuzzerInjectionPoint(65);
const v56 = f28();
FuzzerInjectionPoint(66);
v56 ?? v56;