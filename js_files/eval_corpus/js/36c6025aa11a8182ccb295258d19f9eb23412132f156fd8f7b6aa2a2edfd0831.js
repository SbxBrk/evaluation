
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F0();
FuzzerInjectionPoint(5);
new F0();
FuzzerInjectionPoint(6);
F0[1];
FuzzerInjectionPoint(7);
new Uint8ClampedArray();
FuzzerInjectionPoint(8);
BigInt64Array[98];
FuzzerInjectionPoint(9);
Int8Array.prototype;
FuzzerInjectionPoint(10);
new Int8Array();
FuzzerInjectionPoint(11);
function F15() {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
try { Int16Array.slice(); } catch (e) {}
FuzzerInjectionPoint(15);
try { Uint32Array(); } catch (e) {}
FuzzerInjectionPoint(16);
const t15 = Uint32Array.constructor;
FuzzerInjectionPoint(17);
t15.toString = Array;
FuzzerInjectionPoint(18);
class C26 {

}
FuzzerInjectionPoint(20);
[11,610054375,-4294967297,2147483647,-3,65537,-2147483647];
FuzzerInjectionPoint(21);
const v28 = [-741408384,127,6,10000,-14,4294967296,2147483647,-8416,10];
FuzzerInjectionPoint(22);
class C29 extends F15 {

    [-2] = v28;

}
FuzzerInjectionPoint(25);
C29.prototype = C29;
FuzzerInjectionPoint(26);
new C29();
FuzzerInjectionPoint(27);
C29.e = F15;
FuzzerInjectionPoint(28);
C29.e = C29;
FuzzerInjectionPoint(29);
C29.constructor();
FuzzerInjectionPoint(30);
new C29();
FuzzerInjectionPoint(31);
let v33 = 3127;
FuzzerInjectionPoint(32);
v33--;
FuzzerInjectionPoint(33);
function f36() {
FuzzerInjectionPoint(34);
    return v33;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f36.caller = f36;
FuzzerInjectionPoint(37);
f36();
FuzzerInjectionPoint(38);
Math.tan();
FuzzerInjectionPoint(39);
Math.LN2 = Math;
FuzzerInjectionPoint(40);
("d")[0];
FuzzerInjectionPoint(41);
class C44 {

}
FuzzerInjectionPoint(43);
class C45 extends C44 {

    static ["d"];

}
FuzzerInjectionPoint(46);
Math >>> Math;
FuzzerInjectionPoint(47);
f36();
FuzzerInjectionPoint(48);
f36[2173];
FuzzerInjectionPoint(49);
Uint32Array[2480];
FuzzerInjectionPoint(50);
Uint32Array.constructor = f36;
FuzzerInjectionPoint(51);
const v50 = Uint32Array.constructor;
FuzzerInjectionPoint(52);
try { v50.keys(); } catch (e) {}
FuzzerInjectionPoint(53);
gc({});
FuzzerInjectionPoint(54);
const v57 = [Infinity];
FuzzerInjectionPoint(55);
v57.copyWithin(v57, 488);
FuzzerInjectionPoint(56);
function f59() {
FuzzerInjectionPoint(57);
}