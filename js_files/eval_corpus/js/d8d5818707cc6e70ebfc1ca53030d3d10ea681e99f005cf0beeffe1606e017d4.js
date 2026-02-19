
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f8() {
FuzzerInjectionPoint(2);
    let v9 = -663532.7850352083;
FuzzerInjectionPoint(3);
    v9--;
FuzzerInjectionPoint(4);
    const v14 = {

        b: "replace",

        [v9]: "replace",

        get a() {
FuzzerInjectionPoint(8);
            let v13 = arguments;
FuzzerInjectionPoint(9);
            v13 >>>= v13;
FuzzerInjectionPoint(10);
            return v13;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v14;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f8();
FuzzerInjectionPoint(16);
const v16 = f8();
FuzzerInjectionPoint(17);
9223372036854775807 >>> 9223372036854775807;
FuzzerInjectionPoint(18);
/^xxx$/mdvgi;
FuzzerInjectionPoint(19);
/\p{Script=Greek}/vg;
FuzzerInjectionPoint(20);
(["-1"]).pop();
FuzzerInjectionPoint(21);
const v36 = { ...v16 };