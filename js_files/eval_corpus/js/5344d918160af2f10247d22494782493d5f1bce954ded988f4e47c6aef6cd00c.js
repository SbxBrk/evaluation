
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    const v13 = {

        set f(a7) {
FuzzerInjectionPoint(4);
            Math.ceil();
FuzzerInjectionPoint(5);
            +a5;
FuzzerInjectionPoint(6);
            Math.sqrt(this);
FuzzerInjectionPoint(7);
        },

        b: 1073741825n,

        h: a4,

        [9n]: a4,

        d: a5,

    };
FuzzerInjectionPoint(13);
    v13[9] = v13;
FuzzerInjectionPoint(14);
    return v13;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v14 = f3(f3, 1073741825n);
FuzzerInjectionPoint(17);
v14[9] = v14;
FuzzerInjectionPoint(18);
f3(1073741825n);
FuzzerInjectionPoint(19);
function F16(a18, a19) {
FuzzerInjectionPoint(20);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
    const v20 = this?.constructor;
FuzzerInjectionPoint(22);
    try { new v20(this); } catch (e) {}
FuzzerInjectionPoint(23);
    a18.d = a18;
FuzzerInjectionPoint(24);
    this.f = 9n;
FuzzerInjectionPoint(25);
    this.c = f3;
FuzzerInjectionPoint(26);
    this.b = 9n;
FuzzerInjectionPoint(27);
}

new F16(v14, 1073741825n);
FuzzerInjectionPoint(29);
new F16(v14);
FuzzerInjectionPoint(30);
new F16(9n);
FuzzerInjectionPoint(31);
try { ("c").valueOf(); } catch (e) {}
FuzzerInjectionPoint(32);
("-3").length;
FuzzerInjectionPoint(33);
function f33(a34) {
FuzzerInjectionPoint(34);
    try { a34("bigint"); } catch (e) {}
FuzzerInjectionPoint(35);
    const v38 = {

        3: a34,

        [255](a37) {
FuzzerInjectionPoint(38);
        },

    };
FuzzerInjectionPoint(40);
    Int8Array.d = Int8Array;
FuzzerInjectionPoint(41);
    const v41 = new Int8Array(255, 255, a34);
FuzzerInjectionPoint(42);
    for (let i = 0; i < 10; i++) {

        v41.join(a34);
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    const t44 = "function";
FuzzerInjectionPoint(46);
    t44[268435439] = WeakMap;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f33.g = f33;
FuzzerInjectionPoint(49);
f33(f33);
FuzzerInjectionPoint(50);
const v45 = f33();
FuzzerInjectionPoint(51);
function f46(a47, a48) {
FuzzerInjectionPoint(52);
    const v50 = constructor();

    const v51 = v50?.URIError;
FuzzerInjectionPoint(54);
    try { v51(a47); } catch (e) {}
FuzzerInjectionPoint(55);
    v50.print(v50);

    for (let v54 = 0; v54 < 5; v54++) {
FuzzerInjectionPoint(57);
        v54 - v54;
FuzzerInjectionPoint(58);
        ("p").trim();
FuzzerInjectionPoint(59);
        const v58 = "p" + "p";
FuzzerInjectionPoint(60);
        try { v58.lastIndexOf(-196106738n); } catch (e) {}

        v58 == v58;

        constructor[v58] = v54;
FuzzerInjectionPoint(63);
    }
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
WeakMap.d = WeakMap;
FuzzerInjectionPoint(66);
const v62 = WeakMap?.delete;
FuzzerInjectionPoint(67);
try { new v62(v45); } catch (e) {}

-1059957931 <= -1059957931;
FuzzerInjectionPoint(69);
let v67 = -51530;
FuzzerInjectionPoint(70);
v67 | v67;
FuzzerInjectionPoint(71);
Date();
FuzzerInjectionPoint(72);
v67--;
FuzzerInjectionPoint(73);
const v76 = new Int16Array();

class C77 {

    static n(a79, a80) {

        this.apply(this, v76);
FuzzerInjectionPoint(77);
    }

}
FuzzerInjectionPoint(79);
try { C77.toString(); } catch (e) {}
FuzzerInjectionPoint(80);
/\P{scx=Greek}/dsg;
FuzzerInjectionPoint(81);
/I\x60/mdvg;
FuzzerInjectionPoint(82);
function F88(a90, a91, a92, a93) {
FuzzerInjectionPoint(83);
    if (!new.target) { throw 'must be called with new'; }

    a92 ?? a92;
FuzzerInjectionPoint(85);
}
FuzzerInjectionPoint(86);
F88.arguments = F88;
FuzzerInjectionPoint(87);
f46(f33, 255);

f46();
FuzzerInjectionPoint(89);
%OptimizeFunctionOnNextCall(f46);
FuzzerInjectionPoint(90);
f46();
FuzzerInjectionPoint(91);
%OptimizeFunctionOnNextCall(f33);
FuzzerInjectionPoint(92);
f33(v45);