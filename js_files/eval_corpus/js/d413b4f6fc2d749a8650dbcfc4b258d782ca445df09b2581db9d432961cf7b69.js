
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    m(a5) {
FuzzerInjectionPoint(3);
        function f6(a7, a8) {
FuzzerInjectionPoint(4);
            function f10(a11) {
FuzzerInjectionPoint(5);
                a7 || a7;
FuzzerInjectionPoint(6);
                a7 + Math.fround(a7);
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            C3.onmessage = f10;
FuzzerInjectionPoint(9);
            [] = a7;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        const v21 = ["function",this];
FuzzerInjectionPoint(12);
        const v23 = new Worker(f6, { arguments: v21, type: "function" });
FuzzerInjectionPoint(13);
        return v23;
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
try { C3.apply("56829", C3); } catch (e) {}
FuzzerInjectionPoint(17);
new C3();
FuzzerInjectionPoint(18);
const v26 = new C3();
FuzzerInjectionPoint(19);
try { v26.constructor(); } catch (e) {}
FuzzerInjectionPoint(20);
const v28 = new C3();
FuzzerInjectionPoint(21);
try { v28.m("56829"); } catch (e) {}
FuzzerInjectionPoint(22);
const v30 = [0.06097709517454852,-1000.0,4.0,0.17196994195299398,-1000000000000.0,-2.2250738585072014e-308,-8.6658539098137e+307,333666.26476707216];
FuzzerInjectionPoint(23);
v30[2] = v30;
FuzzerInjectionPoint(24);
const v31 = [-3.0];
FuzzerInjectionPoint(25);
try { v31.findLast(v30); } catch (e) {}
FuzzerInjectionPoint(26);
[0.4750407656396318,-4.2089095487946903e+307,0.6835971520220573,4.0,1e-15,0.0,1000000000000.0,986389.3811076824,-3.0];
FuzzerInjectionPoint(27);
395049887 << 395049887;
FuzzerInjectionPoint(28);
57410 + 57410;
FuzzerInjectionPoint(29);
536870887 !== 536870887;
FuzzerInjectionPoint(30);
6 >>> 6;
FuzzerInjectionPoint(31);
let v46;
FuzzerInjectionPoint(32);
try { v46 = new Uint8ClampedArray(v26, 6, v26); } catch (e) {}
FuzzerInjectionPoint(33);
v46.c = v46;
FuzzerInjectionPoint(34);
const v47 = new Uint8ClampedArray(6);
FuzzerInjectionPoint(35);
v47.reverse();