
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Map {

    static #a;

    static m(a5, a6) {
FuzzerInjectionPoint(4);
        Symbol.iterator;
FuzzerInjectionPoint(5);
        const v9 = {};
FuzzerInjectionPoint(6);
        return -279.6522021131244;
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v10 = new C3();
FuzzerInjectionPoint(10);
try { v10.get(Map); } catch (e) {}
FuzzerInjectionPoint(11);
Symbol.asyncDispose;
FuzzerInjectionPoint(12);
let v16 = 8;
FuzzerInjectionPoint(13);
v16--;
FuzzerInjectionPoint(14);
new Uint8ClampedArray(NaN, NaN, Map);
FuzzerInjectionPoint(15);
const v21 = new Uint8ClampedArray(512);
FuzzerInjectionPoint(16);
let v22;
FuzzerInjectionPoint(17);
try { v22 = v21(); } catch (e) {}
FuzzerInjectionPoint(18);
v22 ?? v22;
FuzzerInjectionPoint(19);
function f24() {
FuzzerInjectionPoint(20);
    const v25 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(21);
    for (let v26 = 0; v26 < 5; v26++) {
FuzzerInjectionPoint(22);
        v26 ^ v26;
FuzzerInjectionPoint(23);
        v26 >> v26;
FuzzerInjectionPoint(24);
        const v29 = v26 & v26;
FuzzerInjectionPoint(25);
        v29 / v29;
FuzzerInjectionPoint(26);
        const v31 = [v25];
FuzzerInjectionPoint(27);
        function f32() {
FuzzerInjectionPoint(28);
        }
FuzzerInjectionPoint(29);
        class C33 extends f32 {

            #d = f32;

        }
FuzzerInjectionPoint(32);
        try { C33.call(129); } catch (e) {}
FuzzerInjectionPoint(33);
        const v35 = new C33();
FuzzerInjectionPoint(34);
        const v36 = v35.constructor;
FuzzerInjectionPoint(35);
        const v37 = new v36();
FuzzerInjectionPoint(36);
        const v38 = v37.__defineSetter__;
FuzzerInjectionPoint(37);
        try { v38(129, v36); } catch (e) {}
FuzzerInjectionPoint(38);
        const v40 = v37?.constructor;
FuzzerInjectionPoint(39);
        try { new v40(); } catch (e) {}
FuzzerInjectionPoint(40);
        try { ("sync").lastIndexOf(v31); } catch (e) {}
FuzzerInjectionPoint(41);
        gc({ type: "minor" });
FuzzerInjectionPoint(42);
        const v48 = {};
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f24();
FuzzerInjectionPoint(46);
f24();
FuzzerInjectionPoint(47);
f24();