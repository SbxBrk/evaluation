
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-4294967295 !== -4294967295;
FuzzerInjectionPoint(2);
try { Array.isArray(-4294967295); } catch (e) {}
FuzzerInjectionPoint(3);
const v6 = new Array(1);
FuzzerInjectionPoint(4);
try { v6.at(v6); } catch (e) {}
FuzzerInjectionPoint(5);
const v11 = [2,2,v6,[Array,"e","e"],"return"];
FuzzerInjectionPoint(6);
const v12 = ["e"];
FuzzerInjectionPoint(7);
try { v12.filter(v6); } catch (e) {}
FuzzerInjectionPoint(8);
class C17 {

    #e;

    static #c;

    get c() {
FuzzerInjectionPoint(12);
        this != this;
FuzzerInjectionPoint(13);
        new Uint16Array(10);
FuzzerInjectionPoint(14);
        new Uint32Array(128);
FuzzerInjectionPoint(15);
        new BigUint64Array(16);
FuzzerInjectionPoint(16);
        return "d";
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
C17.length = C17;
FuzzerInjectionPoint(20);
const v29 = new C17();
FuzzerInjectionPoint(21);
let v30 = new C17();
FuzzerInjectionPoint(22);
const v31 = v30?.constructor;
FuzzerInjectionPoint(23);
try { new v31(); } catch (e) {}
FuzzerInjectionPoint(24);
const v33 = new C17();
FuzzerInjectionPoint(25);
class C34 extends C17 {

    static #valueOf(a36, a37) {
FuzzerInjectionPoint(27);
        super[v30 = C17] = v33;
FuzzerInjectionPoint(28);
        ("b")[a37];
FuzzerInjectionPoint(29);
        typeof this === "undefined";
FuzzerInjectionPoint(30);
        return "b";
FuzzerInjectionPoint(31);
    }

    [v29] = v29;

    static ["d"];

    [v30] = "a";

    static 16;

    static #d;

    [v30];

}
FuzzerInjectionPoint(39);
try { new C34(); } catch (e) {}
FuzzerInjectionPoint(40);
const v43 = new C34();
FuzzerInjectionPoint(41);
const v44 = new C34();
FuzzerInjectionPoint(42);
new C34();
FuzzerInjectionPoint(43);
function f46(a47, a48) {
FuzzerInjectionPoint(44);
    const v64 = {

        ...a47,

        c: v43,

        e: v44,

        __proto__: C17,

        [a47]: C17,

        ...a48,

        [a47](a50, a51, a52, a53) {
FuzzerInjectionPoint(52);
            const v54 = (a55, a56, a57) => {
FuzzerInjectionPoint(53);
                a57--;
FuzzerInjectionPoint(54);
                return a50;
FuzzerInjectionPoint(55);
            };
FuzzerInjectionPoint(56);
            try { a50(); } catch (e) {}
FuzzerInjectionPoint(57);
            a53 = this;
FuzzerInjectionPoint(58);
            super[v43];
FuzzerInjectionPoint(59);
            /A(?:ab)|cde(ab|cde)(?=)/musi;
FuzzerInjectionPoint(60);
            /Ua\Sc/udgiy;
FuzzerInjectionPoint(61);
            /[\0]/mdvsgiy;
FuzzerInjectionPoint(62);
            return v30;
FuzzerInjectionPoint(63);
        },

    };
FuzzerInjectionPoint(65);
}
FuzzerInjectionPoint(66);
try { f46.bind(1); } catch (e) {}
FuzzerInjectionPoint(67);
const v66 = f46(C34, v30);
FuzzerInjectionPoint(68);
f46(C34, "b");
FuzzerInjectionPoint(69);
const v68 = f46("a", "b");
FuzzerInjectionPoint(70);
try { v68.expm1(v68, v30, v66, "a", "b"); } catch (e) {}
FuzzerInjectionPoint(71);
const v70 = [-1000000.0,1.0,-683984.3733051163,-1000000000000.0,-4.0,-1000000000000.0];
FuzzerInjectionPoint(72);
try { v70.flat(); } catch (e) {}
FuzzerInjectionPoint(73);
[1.3487828874046755e+307,1000.0,0.8769554921247963,0.8450726927579159,0.7372829988312185,8.297456442527127e+306,-7.196878599047346e+307,5.0,-781133.9843141905];
FuzzerInjectionPoint(74);
[171260.72483048798,-1.0,1.5757540821742578e+308,-6.9440018870925595,0.5644057724267428,6.928324867534705,0.7740005607149084,-1000000000000.0,-1.7976931348623157e+308,4.0];
FuzzerInjectionPoint(75);
f46(C34, v11);