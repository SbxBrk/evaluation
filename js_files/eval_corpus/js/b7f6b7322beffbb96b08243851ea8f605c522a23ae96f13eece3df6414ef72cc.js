
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = 2.2250738585072014e-308;
FuzzerInjectionPoint(4);
    this.d = a5;
FuzzerInjectionPoint(5);
    this.g = 2.2250738585072014e-308;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F3(2.2250738585072014e-308);
FuzzerInjectionPoint(8);
const v7 = new F3(-2.8186380623846947);
FuzzerInjectionPoint(9);
new F3(v7);
FuzzerInjectionPoint(10);
class C15 {

    m(a17) {
FuzzerInjectionPoint(12);
        function f18(a19, a20) {
FuzzerInjectionPoint(13);
            let v21 = this;
FuzzerInjectionPoint(14);
            function f22(a23) {
FuzzerInjectionPoint(15);
                a19 || a19;
FuzzerInjectionPoint(16);
                const v29 = Math.fround(a19);
FuzzerInjectionPoint(17);
                const v30 = %WasmArray();
FuzzerInjectionPoint(18);
                a19 = f22;
FuzzerInjectionPoint(19);
                v21 = this;
FuzzerInjectionPoint(20);
                -52047 === -52047;
FuzzerInjectionPoint(21);
                ("56829").length;
FuzzerInjectionPoint(22);
                a19 + v29;
FuzzerInjectionPoint(23);
                let v38 = 1000000.0;
FuzzerInjectionPoint(24);
                const v39 = +v38;
FuzzerInjectionPoint(25);
                Math.hypot(v39);
FuzzerInjectionPoint(26);
                v38++;
FuzzerInjectionPoint(27);
                const v42 = !1073741824;
FuzzerInjectionPoint(28);
                1217815879 >> v38;
FuzzerInjectionPoint(29);
                Math.ceil(v42);
FuzzerInjectionPoint(30);
                +v39;
FuzzerInjectionPoint(31);
            }
FuzzerInjectionPoint(32);
            C15.onmessage = f22;
FuzzerInjectionPoint(33);
            [] = a19;
FuzzerInjectionPoint(34);
        }
FuzzerInjectionPoint(35);
        const v48 = ["function",this];
FuzzerInjectionPoint(36);
        const v50 = new Worker(f18, { arguments: v48, type: "function" });
FuzzerInjectionPoint(37);
        return v50;
FuzzerInjectionPoint(38);
    }

}
FuzzerInjectionPoint(40);
try { C15.apply("56829", C15); } catch (e) {}
FuzzerInjectionPoint(41);
new C15();
FuzzerInjectionPoint(42);
const v53 = new C15();
FuzzerInjectionPoint(43);
try { v53.constructor(); } catch (e) {}
FuzzerInjectionPoint(44);
const v55 = new C15();
FuzzerInjectionPoint(45);
try { v55.m("56829"); } catch (e) {}
FuzzerInjectionPoint(46);
const v57 = [0.06097709517454852,-1000.0,4.0,0.17196994195299398,-1000000000000.0,-2.2250738585072014e-308,-8.6658539098137e+307,333666.26476707216];
FuzzerInjectionPoint(47);
v57[2] = v57;
FuzzerInjectionPoint(48);
const v58 = [-3.0];
FuzzerInjectionPoint(49);
try { v58.findLast(v57); } catch (e) {}
FuzzerInjectionPoint(50);
[0.4750407656396318,-4.2089095487946903e+307,0.6835971520220573,4.0,1e-15,0.0,1000000000000.0,986389.3811076824,-3.0];
FuzzerInjectionPoint(51);
395049887 << 395049887;
FuzzerInjectionPoint(52);
57410 + 57410;
FuzzerInjectionPoint(53);
536870887 !== 536870887;
FuzzerInjectionPoint(54);
6 >>> 6;
FuzzerInjectionPoint(55);
let v73;
FuzzerInjectionPoint(56);
try { v73 = new Uint8ClampedArray(v53, 6, v53); } catch (e) {}
FuzzerInjectionPoint(57);
v73.c = v73;
FuzzerInjectionPoint(58);
const v74 = new Uint8ClampedArray(6);
FuzzerInjectionPoint(59);
v74.reverse();