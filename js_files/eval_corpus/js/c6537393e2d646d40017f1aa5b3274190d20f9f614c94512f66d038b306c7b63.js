
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [268435440,3,512,65536,4294967297,-20989,6,21527,1024,-35873];
FuzzerInjectionPoint(2);
const v1 = [268435456,65536,-14,16,257,-65537];
FuzzerInjectionPoint(3);
[4096,-268435456,4294967295,9223372036854775807,-9,15,-128,10000,268435441,-31873];
FuzzerInjectionPoint(4);
class C3 {

    p(a5, a6) {
FuzzerInjectionPoint(6);
        super.m();
FuzzerInjectionPoint(7);
        return a5;
FuzzerInjectionPoint(8);
    }

    [v0] = v0;

    [v1];

}
FuzzerInjectionPoint(12);
C3.name = C3;
FuzzerInjectionPoint(13);
const v8 = new C3();
FuzzerInjectionPoint(14);
const t13 = v8.constructor;
FuzzerInjectionPoint(15);
new t13();
FuzzerInjectionPoint(16);
const v11 = new C3();
FuzzerInjectionPoint(17);
v11.f = v11;
FuzzerInjectionPoint(18);
const v12 = new C3();
FuzzerInjectionPoint(19);
const t18 = v12.constructor;
FuzzerInjectionPoint(20);
new t18();
FuzzerInjectionPoint(21);
class C15 {

    static #c;

    p(a17, a18, a19, a20) {
FuzzerInjectionPoint(24);
        a18[v11];
FuzzerInjectionPoint(25);
        return -1000000000.0;
FuzzerInjectionPoint(26);
    }

    #d;

}
FuzzerInjectionPoint(29);
new C15();
FuzzerInjectionPoint(30);
new C15();
FuzzerInjectionPoint(31);
const v27 = new C15();
FuzzerInjectionPoint(32);
const t31 = v27.constructor;
FuzzerInjectionPoint(33);
new t31();
FuzzerInjectionPoint(34);
new C15();
FuzzerInjectionPoint(35);
([-2.0,0.06486430644501728]).at();
FuzzerInjectionPoint(36);
[1000.0];
FuzzerInjectionPoint(37);
const v34 = [989.2084304803377,-0.0,0.0,490286.6916194109,-108117.57388860604,1.2229792628623187e+308,2.519845841319338];
FuzzerInjectionPoint(38);
let v37 = 5;
FuzzerInjectionPoint(39);
v37--;
FuzzerInjectionPoint(40);
class C39 {

    static toString(a41, a42, a43) {
FuzzerInjectionPoint(42);
        this[v34] ??= v37;
FuzzerInjectionPoint(43);
        a42.length = 4294967297;
FuzzerInjectionPoint(44);
        function F44(a46, a47) {
FuzzerInjectionPoint(45);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(46);
            this.g = a47;
FuzzerInjectionPoint(47);
        }
FuzzerInjectionPoint(48);
        F44();
FuzzerInjectionPoint(49);
        F44();
FuzzerInjectionPoint(50);
        return a42;
FuzzerInjectionPoint(51);
    }

}
FuzzerInjectionPoint(53);
try { C39.toString(); } catch (e) {}
FuzzerInjectionPoint(54);
new C39();
FuzzerInjectionPoint(55);
C39.h = C39;
FuzzerInjectionPoint(56);
new C39();
FuzzerInjectionPoint(57);
try { C39(); } catch (e) {}
FuzzerInjectionPoint(58);
function f54() {
FuzzerInjectionPoint(59);
    const v55 = {};
FuzzerInjectionPoint(60);
    v55.g = v55;
FuzzerInjectionPoint(61);
    return v55;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
let v56 = f54();
FuzzerInjectionPoint(64);
const v57 = [-865879.4747004735];
FuzzerInjectionPoint(65);
function f58() {
FuzzerInjectionPoint(66);
    const v61 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(67);
    v61[5] = v61;
FuzzerInjectionPoint(68);
    const v62 = v61.at();
FuzzerInjectionPoint(69);
    v62 != v62;
FuzzerInjectionPoint(70);
    for (let v64 = 0; v64 < 5; v64++) {
FuzzerInjectionPoint(71);
        const v65 = v61[v64];
FuzzerInjectionPoint(72);
        v65 ^ v65;
FuzzerInjectionPoint(73);
        const v67 = v56--;
FuzzerInjectionPoint(74);
        v67 - v67;
FuzzerInjectionPoint(75);
        const v69 = [v65];
FuzzerInjectionPoint(76);
        try { v69.slice(); } catch (e) {}
FuzzerInjectionPoint(77);
    }
FuzzerInjectionPoint(78);
    function f71(a72) {
FuzzerInjectionPoint(79);
        a72 !== a72;
FuzzerInjectionPoint(80);
        const v75 = {

            ...v57,

            get f() {
FuzzerInjectionPoint(83);
            },

        };
FuzzerInjectionPoint(85);
        v75[0] = v75;
FuzzerInjectionPoint(86);
        v75[0] = v75;
FuzzerInjectionPoint(87);
    }
FuzzerInjectionPoint(88);
    Uint8Array.prototype = Uint8Array;
FuzzerInjectionPoint(89);
    new Uint8Array();
FuzzerInjectionPoint(90);
    f71();
FuzzerInjectionPoint(91);
    f71();
FuzzerInjectionPoint(92);
    let v81;
FuzzerInjectionPoint(93);
    try { v81 = new Symbol(); } catch (e) {}
FuzzerInjectionPoint(94);
    v81 ?? v81;
FuzzerInjectionPoint(95);
}
FuzzerInjectionPoint(96);
f58();
FuzzerInjectionPoint(97);
f58();
FuzzerInjectionPoint(98);
%OptimizeMaglevOnNextCall(f58);
FuzzerInjectionPoint(99);
f58();