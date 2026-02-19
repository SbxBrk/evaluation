
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-4294967295 !== -4294967295;
FuzzerInjectionPoint(2);
try { Array.isArray(9007199254740992); } catch (e) {}
FuzzerInjectionPoint(3);
const v7 = Array(1);
FuzzerInjectionPoint(4);
try { v7.at(v7); } catch (e) {}
FuzzerInjectionPoint(5);
[2,2,v7,"e"];
FuzzerInjectionPoint(6);
const v11 = ["e"];
FuzzerInjectionPoint(7);
try { v11.filter(v7); } catch (e) {}
FuzzerInjectionPoint(8);
class C13 {

    #e;

    static #c;

    get c() {
FuzzerInjectionPoint(12);
        Uint16Array(-4294967295, 9007199254740992, C13);
FuzzerInjectionPoint(13);
        Uint32Array("e", 9007199254740992, 9007199254740992);
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
C13.length = C13;
FuzzerInjectionPoint(17);
new C13();
FuzzerInjectionPoint(18);
const v20 = new C13();
FuzzerInjectionPoint(19);
const t18 = v20?.constructor;
FuzzerInjectionPoint(20);
new t18();
FuzzerInjectionPoint(21);
new C13();
FuzzerInjectionPoint(22);
class C24 extends C13 {

}
FuzzerInjectionPoint(24);
new C24();
FuzzerInjectionPoint(25);
new C24();
FuzzerInjectionPoint(26);
new C24();
FuzzerInjectionPoint(27);
function f28(a29, a30) {
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f28();
FuzzerInjectionPoint(30);
const v32 = f28();
FuzzerInjectionPoint(31);
try { v32.expm1(); } catch (e) {}
FuzzerInjectionPoint(32);
const v34 = [-1000000.0,1.0,-683984.3733051163,-1000000000000.0,-4.0,-1000000000000.0];
FuzzerInjectionPoint(33);
try { v34.flat(); } catch (e) {}
FuzzerInjectionPoint(34);
[171260.72483048798,-1.0,1.5757540821742578e+308,-6.9440018870925595,0.5644057724267428,6.928324867534705,0.7740005607149084,-1000000000000.0,-1.7976931348623157e+308,4.0];
FuzzerInjectionPoint(35);
const t33 = "number";
FuzzerInjectionPoint(36);
t33[1] = "number";