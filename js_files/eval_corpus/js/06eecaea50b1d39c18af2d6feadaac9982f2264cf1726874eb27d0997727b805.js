
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static m(a5, a6) {
FuzzerInjectionPoint(3);
        for (let v7 = 0; v7 < 32; v7++) {
FuzzerInjectionPoint(4);
            this["p" & v7] = v7;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        return "7";
FuzzerInjectionPoint(7);
    }

    [1000.0];

    static MIN_VALUE = 1024;

}
FuzzerInjectionPoint(11);
const v10 = C3?.constructor;
FuzzerInjectionPoint(12);
try { new v10("7", 1024, v10, C3); } catch (e) {}
FuzzerInjectionPoint(13);
const v12 = C3?.__lookupSetter__;
FuzzerInjectionPoint(14);
v12.name;
FuzzerInjectionPoint(15);
let v14;
FuzzerInjectionPoint(16);
try { v14 = new v12(1000.0); } catch (e) {}
FuzzerInjectionPoint(17);
const v15 = new C3();
FuzzerInjectionPoint(18);
v15[-2] = v15;
FuzzerInjectionPoint(19);
const v16 = new C3(v15, C3);
FuzzerInjectionPoint(20);
v16[1000];
FuzzerInjectionPoint(21);
const v18 = new C3();
FuzzerInjectionPoint(22);
const v19 = v18?.constructor;
FuzzerInjectionPoint(23);
try { new v19(C3, v14); } catch (e) {}
FuzzerInjectionPoint(24);
const v21 = v18[1000];
FuzzerInjectionPoint(25);
v21 ?? v21;
FuzzerInjectionPoint(26);
const v23 = [1000.0,v18];
FuzzerInjectionPoint(27);
const v24 = [1000.0];
FuzzerInjectionPoint(28);
try { v24.copyWithin(1024, 1000.0); } catch (e) {}
FuzzerInjectionPoint(29);
[v23,v18,1024,1024];
FuzzerInjectionPoint(30);
const v28 = [-65536];
FuzzerInjectionPoint(31);
try { v28.lastIndexOf(1000.0); } catch (e) {}
FuzzerInjectionPoint(32);
v28.toLocaleString();
FuzzerInjectionPoint(33);
const v32 = new Uint8ClampedArray();
FuzzerInjectionPoint(34);
const v33 = v32?.__defineSetter__;
FuzzerInjectionPoint(35);
try { new v33(1024, 1024); } catch (e) {}
FuzzerInjectionPoint(36);
const v35 = v32?.entries;
FuzzerInjectionPoint(37);
try { v35.toString(); } catch (e) {}
FuzzerInjectionPoint(38);
try { new v35(); } catch (e) {}
FuzzerInjectionPoint(39);
try { ("charAt").blink(); } catch (e) {}
FuzzerInjectionPoint(40);
const v40 = (-65536).valueOf("charAt");
FuzzerInjectionPoint(41);
v40 === v40;