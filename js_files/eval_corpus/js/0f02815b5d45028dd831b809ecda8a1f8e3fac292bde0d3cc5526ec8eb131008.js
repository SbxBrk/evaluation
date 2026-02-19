
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0,1e-15,-6.094623345858478,1000000000.0,2.0,-1.7976931348623157e+308,1.7976931348623157e+308,-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
const v1 = [-1.0];
FuzzerInjectionPoint(3);
const v2 = [-2.2250738585072014e-308,-1.9329243176651403,-1000000000000.0,-1000000000.0];
FuzzerInjectionPoint(4);
class C3 {

    static valueOf(a5, a6) {
FuzzerInjectionPoint(6);
        super[v2] = a6;
FuzzerInjectionPoint(7);
        gc({ execution: "sync", type: "major" });
FuzzerInjectionPoint(8);
        return "sync";
FuzzerInjectionPoint(9);
    }

    d = v1;

    [v0];

    static [-1] = v1;

}
FuzzerInjectionPoint(14);
const v12 = new C3();
FuzzerInjectionPoint(15);
const v13 = v12?.constructor;
FuzzerInjectionPoint(16);
try { new v13(); } catch (e) {}
FuzzerInjectionPoint(17);
new C3();
FuzzerInjectionPoint(18);
const v16 = new C3();
FuzzerInjectionPoint(19);
try { ("test").isWellFormed(); } catch (e) {}
FuzzerInjectionPoint(20);
const v21 = [-2.0,1000000000.0,-0.37392881072328166,5.0];
FuzzerInjectionPoint(21);
try { v21.with(v16, v16); } catch (e) {}
FuzzerInjectionPoint(22);
[449.9694772468372,-925.3503057227804,-0.0,-1000000000.0];
FuzzerInjectionPoint(23);
const v24 = [-1000000000000.0,-2.2250738585072014e-308,NaN,3.0,2.220446049250313e-16,-4.0];
FuzzerInjectionPoint(24);
try { v24.every(v2); } catch (e) {}
FuzzerInjectionPoint(25);
class C32 {

}
FuzzerInjectionPoint(27);
C32.length = C32;
FuzzerInjectionPoint(28);
const v34 = C32.bind(679.8711577462607)?.b;
FuzzerInjectionPoint(29);
try { new v34(v12, v24); } catch (e) {}
FuzzerInjectionPoint(30);
const v36 = C32.constructor;
FuzzerInjectionPoint(31);
v36.c = v36;
FuzzerInjectionPoint(32);
const v37 = new C32();
FuzzerInjectionPoint(33);
const v38 = v37?.constructor;
FuzzerInjectionPoint(34);
try { new v38(); } catch (e) {}
FuzzerInjectionPoint(35);
const v40 = new C32();
FuzzerInjectionPoint(36);
const v41 = v40?.constructor;
FuzzerInjectionPoint(37);
try { new v41(); } catch (e) {}
FuzzerInjectionPoint(38);
const v43 = v40.__lookupGetter__;
FuzzerInjectionPoint(39);
v43.name;
FuzzerInjectionPoint(40);
let v45;
FuzzerInjectionPoint(41);
try { v45 = v43(-5.0); } catch (e) {}
FuzzerInjectionPoint(42);
v45 ?? v45;
FuzzerInjectionPoint(43);
let v47 = 2;
FuzzerInjectionPoint(44);
v47 !== v47;
FuzzerInjectionPoint(45);
const v49 = v47--;
FuzzerInjectionPoint(46);
v49 + v49;
FuzzerInjectionPoint(47);
Uint16Array[1];
FuzzerInjectionPoint(48);
6 - 6;
FuzzerInjectionPoint(49);
new BigUint64Array(6);
FuzzerInjectionPoint(50);
function f58() {
FuzzerInjectionPoint(51);
    -163530867 != -163530867;
FuzzerInjectionPoint(52);
    function f62(a63) {
FuzzerInjectionPoint(53);
        const v64 = { a: -163530867 };
FuzzerInjectionPoint(54);
        v64.a = v64;
FuzzerInjectionPoint(55);
        const v65 = [536870912,4];
FuzzerInjectionPoint(56);
        let v68 = v65 >> 45324;
FuzzerInjectionPoint(57);
        v68--;
FuzzerInjectionPoint(58);
        v68 - v68;
FuzzerInjectionPoint(59);
        const v71 = Math.log2(v68);
FuzzerInjectionPoint(60);
        v71 >>> v71;
FuzzerInjectionPoint(61);
        v64.b = v64;
FuzzerInjectionPoint(62);
        return v65;
FuzzerInjectionPoint(63);
    }
FuzzerInjectionPoint(64);
    f62();
FuzzerInjectionPoint(65);
    return f58;
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
f58();
FuzzerInjectionPoint(68);
const v75 = f58();
FuzzerInjectionPoint(69);
try { new v75(); } catch (e) {}
FuzzerInjectionPoint(70);
%OptimizeMaglevOnNextCall(f58);
FuzzerInjectionPoint(71);
const v77 = f58();
FuzzerInjectionPoint(72);
v77.arguments = v77;
FuzzerInjectionPoint(73);
const v78 = v77?.bind;
FuzzerInjectionPoint(74);
let v79;
FuzzerInjectionPoint(75);
try { v79 = new v78(v47); } catch (e) {}
FuzzerInjectionPoint(76);
v79 ?? v79;